import argon2 from "argon2";
import { AppError } from "../../errors/app-error.js";
import prisma, { Prisma } from "../../config/prisma.js";
import {sessionConfig, createSessionToken, hashSessionToken} from "./auth.session.js";

async function registerUser({ name, email, password }) {
    const existingUser = await prisma.user.findUnique({
        where: { email },
        select: { id: true }
    });
    
    if (existingUser) {
        throw new AppError(
            "CONFLICT",
            "User already exists"
        );
    }
    
    const passwordHash = await argon2.hash(password);
    
    try {
        return await prisma.user.create({
            data: {
                name,
                email,
                passwordHash
            },
            select: {
                id: true,
                name: true,
                email: true
            }
        });
    } catch (error) {
        if (
            error instanceof Prisma.PrismaClientKnownRequestError &&
            error.code === "P2002"
        ) {
            throw new AppError(
                "CONFLICT",
                "A user with this email already exists"
            );
        }
        
        throw error;
    }
}

async function loginUser({ email, password }) {
    const user = await prisma.user.findUnique({
        where: { email },
        select: {
            id: true,
            name: true,
            email: true,
            passwordHash: true
        }
    });

    if (!user) {
        throw new AppError("UNAUTHENTICATED", "Invalid email or password");
    }

    const passwordMatches = await argon2.verify(user.passwordHash, password);

    if (!passwordMatches) {
        throw new AppError("UNAUTHENTICATED", "Invalid email or password");
    }
    
    const sessionToken = createSessionToken();
    
    const sessionExpiresAt = new Date(
        Date.now() + Math.min(
            sessionConfig.idleTimeoutMs,
            sessionConfig.absoluteTimeoutMs
        )
    );
    
    const session = await prisma.session.create({
        data: {
            userId: user.id,
            tokenHash: hashSessionToken(sessionToken),
            expiresAt: sessionExpiresAt
        },
        select: {
            expiresAt: true
        }
    });

    return {
        user: {
            id: user.id,
            name: user.name,
            email: user.email
        },
        sessionToken,
        sessionExpiresAt: session.expiresAt
    };
}

async function logoutUser(token) {
    if (
        typeof token !== "string" ||
        !/^[a-f0-9]{64}$/.test(token)
    ) {
        return;
    }

    await prisma.session.updateMany({
        where: {
            tokenHash: hashSessionToken(token),
            revokedAt: null
        },
        data: {
            revokedAt: new Date()
        }
    });
}

async function authenticateSession(token) {
    if (
        typeof token !== "string" ||
        !/^[a-f0-9]{64}$/.test(token)
    ) {
        throw new AppError(
            "UNAUTHENTICATED",
            "Invalid or expired session"
        );
    }
    
    const tokenHash = hashSessionToken(token);
    
    const select = {
        id: true,
        userId: true,
        expiresAt: true,
        revokedAt: true,
        createAt: true
    };
    
    let session = await prisma.session.findUnique({
        where: { tokenHash },
        select
    });
    
    const now = Date.now();
    
    if (
        !session ||
        session.revokedAt !== null ||
        session.expiresAt.getTime() <= now
    ) {
        throw new AppError(
            "UNAUTHENTICATED",
            "Invalid or expired session"
        );
    }
    
    const absoluteExpiresAt =
        session.createAt.getTime() +
        sessionConfig.absoluteTimeoutMs;
    
    if (absoluteExpiresAt <= now) {
        throw new AppError(
            "UNAUTHENTICATED",
            "Invalid or expired session"
        );
    }
    
    const nextExpiresAt = new Date(
        Math.min(
            now + sessionConfig.idleTimeoutMs,
            absoluteExpiresAt
        )
    );
    
    const currentExpiryMs = session.expiresAt.getTime();
    const nextExpiryMs = nextExpiresAt.getTime();
    
    const shouldRenew =
        nextExpiryMs > currentExpiryMs &&
        (
            nextExpiryMs - currentExpiryMs >=
            sessionConfig.renewalIntervalMs ||
            nextExpiryMs === absoluteExpiresAt
        );
    
    if (shouldRenew) {
        const result = await prisma.session.updateMany({
            where: {
                id: session.id,
                revokedAt: null,
                expiresAt: {
                    equals: session.expiresAt,
                    gt: new Date()
                }
            },
            data: {
                expiresAt: nextExpiresAt
            }
        });
        
        if (result.count === 1) {
            session.expiresAt = nextExpiresAt;
        } else {
            session = await prisma.session.findUnique({
                where: { tokenHash },
                select
            });
        }
    }
    
    const checkedAt = Date.now();
    
    if (
        !session ||
        session.revokedAt !== null ||
        session.expiresAt.getTime() <= checkedAt ||
        absoluteExpiresAt <= checkedAt
    ) {
        throw new AppError(
            "UNAUTHENTICATED",
            "Invalid or expired session"
        );
    }
    
    return {
        userId: session.userId,
        sessionId: session.id,
        sessionExpiresAt: new Date(
            Math.min(
                session.expiresAt.getTime(),
                absoluteExpiresAt
            )
        )
    };
}

export { registerUser, loginUser, logoutUser, authenticateSession };
