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
    const tokenHash = hashSessionToken(sessionToken);
    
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
            expiresAt: sessionExpiresAt,
            tokens: {
                create: {
                    tokenHash
                }
            }
        },
        select: {
            expiresAt: true,
            createAt: true
        }
    });

    return {
        user: {
            id: user.id,
            name: user.name,
            email: user.email
        },
        sessionToken,
        sessionExpiresAt: session.expiresAt,
        sessionAbsoluteExpiresAt: new Date(
            session.createAt.getTime() +
            sessionConfig.absoluteTimeoutMs
        )
    };
}

async function logoutUser(token) {
    if (
        typeof token !== "string" ||
        !/^[a-f0-9]{64}$/.test(token)
    ) {
        return;
    }
    
    const storedToken = await prisma.sessionToken.findUnique({
        where: {
            tokenHash: hashSessionToken(token)
        },
        select: {
            sessionId: true
        }
    });
    
    if (!storedToken) {
        return;
    }
    
    await prisma.session.updateMany({
        where: {
            id: storedToken.sessionId,
            revokedAt: null
        },
        data: {
            revokedAt: new Date()
        }
    });
}

async function saveSessionTokenRotation({
                                            session,
                                            currentTokenHash,
                                            replacementTokenHash
                                        }) {
    return prisma.$transaction(async (tx) => {
        const rotatedAt = new Date();
        
        const result = await tx.session.updateMany({
            where: {
                id: session.id,
                tokenHash: currentTokenHash,
                lastRotatedAt: session.lastRotatedAt,
                revokedAt: null,
                expiresAt: {
                    gt: rotatedAt
                },
                createAt: {
                    gt: new Date(
                        rotatedAt.getTime() -
                        sessionConfig.absoluteTimeoutMs
                    )
                }
            },
            data: {
                tokenHash: replacementTokenHash,
                lastRotatedAt: rotatedAt
            }
        });
        
        if (result.count !== 1) {
            return false;
        }
        
        const graceStartedAt = Date.now();
        
        const graceExpiresAt = new Date(
            Math.min(
                graceStartedAt + sessionConfig.rotationGraceMs,
                session.createAt.getTime() +
                sessionConfig.absoluteTimeoutMs
            )
        );
        
        await tx.sessionToken.update({
            where: {
                tokenHash: currentTokenHash
            },
            data: {
                graceExpiresAt
            }
        });
        
        await tx.sessionToken.create({
            data: {
                tokenHash: replacementTokenHash,
                sessionId: session.id
            }
        });
        
        return true;
    }, {
        isolationLevel:
        Prisma.TransactionIsolationLevel.ReadCommitted
    });
}

async function authenticateGraceToken(tokenHash) {
    const storedToken = await prisma.sessionToken.findUnique({
        where: { tokenHash },
        include: {
            session: true
        }
    });
    
    const now = Date.now();
    
    if (
        !storedToken ||
        storedToken.graceExpiresAt === null ||
        storedToken.graceExpiresAt.getTime() <= now
    ) {
        throw new AppError(
            "UNAUTHENTICATED",
            "Invalid or expired session"
        );
    }
    
    const { session } = storedToken;
    
    const absoluteExpiresAt =
        session.createAt.getTime() +
        sessionConfig.absoluteTimeoutMs;
    
    if (
        session.tokenHash === tokenHash ||
        session.revokedAt !== null ||
        session.expiresAt.getTime() <= now ||
        absoluteExpiresAt <= now
    ) {
        throw new AppError(
            "UNAUTHENTICATED",
            "Invalid or expired session"
        );
    }
    
    return {
        userId: session.userId,
        sessionId: session.id,
        replacementToken: null,
        sessionExpiresAt: new Date(
            Math.min(
                session.expiresAt.getTime(),
                absoluteExpiresAt
            )
        ),
        sessionAbsoluteExpiresAt: new Date(
            absoluteExpiresAt
        )
    };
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
        createAt: true,
        lastRotatedAt: true
    };
    
    let session = await prisma.session.findUnique({
        where: { tokenHash },
        select
    });
    
    if (!session) {
        return authenticateGraceToken(tokenHash);
    }
    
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
                tokenHash,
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
            if (!session) {
                return authenticateGraceToken(tokenHash);
            }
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
    
    const shouldRotate =
        checkedAt - session.lastRotatedAt.getTime() >=
        sessionConfig.rotationIntervalMs;
    
    let replacementToken = null;
    let replacementTokenHash = null;
    
    if (shouldRotate) {
        replacementToken = createSessionToken();
        replacementTokenHash = hashSessionToken(
            replacementToken
        );
        
        const rotationSaved = await saveSessionTokenRotation({
            session,
            currentTokenHash: tokenHash,
            replacementTokenHash
        });
        
        if (!rotationSaved) {
            return authenticateGraceToken(tokenHash);
        }
    }
    
    return {
        userId: session.userId,
        sessionId: session.id,
        replacementToken,
        sessionExpiresAt: new Date(
            Math.min(
                session.expiresAt.getTime(),
                absoluteExpiresAt
            )
        ),
        sessionAbsoluteExpiresAt: new Date(
            absoluteExpiresAt
        )
    };
}

export { registerUser, loginUser, logoutUser, authenticateSession };
