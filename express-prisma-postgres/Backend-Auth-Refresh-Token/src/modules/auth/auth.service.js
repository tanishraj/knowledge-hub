import argon2 from "argon2";
import jwt from "jsonwebtoken";
import { randomUUID } from "node:crypto";
import { AppError } from "../../errors/app-error.js";

import prisma, { Prisma } from "../../config/prisma.js";
import {
    createAccessToken,
    createRefreshToken,
    verifyRefreshToken,
    hashRefreshToken
} from "./auth.token.js";

const MAX_TRANSACTION_ATTEMPTS = 3;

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

    const accessToken = createAccessToken(user.id);
    const refreshToken = createRefreshToken(user.id);
    const refreshPayload = verifyRefreshToken(refreshToken);
    const refreshExpiresAt = new Date(refreshPayload.exp * 1000);

    await prisma.refreshToken.create({
        data: {
            id: refreshPayload.jti,
            userId: user.id,
            tokenHash: hashRefreshToken(refreshToken),
            familyId: randomUUID(),
            expiresAt: refreshExpiresAt
        }
    });

    return {
        user: {
            id: user.id,
            name: user.name,
            email: user.email
        },
        accessToken,
        refreshToken,
        refreshExpiresAt
    };
}

async function refreshTokens(token) {
    if (typeof token !== "string" || !token) {
        throw new AppError("UNAUTHENTICATED", "Refresh token is missing");
    }

    let payload;

    try {
        payload = verifyRefreshToken(token);
    } catch (error) {
        if (error instanceof jwt.JsonWebTokenError) {
            throw new AppError("UNAUTHENTICATED", "Invalid or expired refresh token");
        }

        throw error;
    }

    const userId = Number(payload?.sub);

    if (
        typeof payload?.sub !== "string" ||
        typeof payload?.jti !== "string" ||
        !payload.jti ||
        !Number.isSafeInteger(userId) ||
        userId <= 0
    ) {
        throw new AppError("UNAUTHENTICATED", "Invalid refresh token");
    }

    const result = await rotateRefreshToken(token, userId, payload.jti);

    if (!result) {
        throw new AppError(
            "UNAUTHENTICATED",
            "Refresh token is no longer active. Please log in again."
        );
    }

    return {
        accessToken: createAccessToken(result.userId),
        refreshToken: result.refreshToken,
        refreshExpiresAt: result.expiresAt
    };
}

async function logoutUser(token) {
    if (typeof token !== "string" || !token) {
        return;
    }

    const tokenHash = hashRefreshToken(token);

    await runAuthTransaction(async (tx) => {
        const storedToken = await tx.refreshToken.findUnique({
            where: { tokenHash },
            select: { familyId: true }
        });

        if (!storedToken) {
            return;
        }

        await tx.refreshToken.updateMany({
            where: {
                familyId: storedToken.familyId,
                revokedAt: null
            },
            data: { revokedAt: new Date() }
        });
    });
}

async function rotateRefreshToken(token, userId, tokenId) {
    const tokenHash = hashRefreshToken(token);

    return runAuthTransaction(async (tx) => {
        const storedToken = await tx.refreshToken.findUnique({
            where: { tokenHash }
        });

        if (
            !storedToken ||
            storedToken.userId !== userId ||
            storedToken.id !== tokenId
        ) {
            return null;
        }

        const now = new Date();

        if (
            storedToken.revokedAt ||
            storedToken.expiresAt <= now
        ) {
            return null;
        }

        if (storedToken.usedAt) {
            await tx.refreshToken.updateMany({
                where: {
                    familyId: storedToken.familyId,
                    revokedAt: null
                },
                data: { revokedAt: now }
            });

            return null;
        }

        await tx.refreshToken.update({
            where: { id: storedToken.id },
            data: { usedAt: now }
        });

        const replacement = createRefreshToken(
            storedToken.userId,
            storedToken.expiresAt
        );

        const replacementPayload = verifyRefreshToken(replacement);

        await tx.refreshToken.create({
            data: {
                id: replacementPayload.jti,
                userId: storedToken.userId,
                tokenHash: hashRefreshToken(replacement),
                familyId: storedToken.familyId,
                expiresAt: storedToken.expiresAt
            }
        });

        return {
            userId: storedToken.userId,
            refreshToken: replacement,
            expiresAt: storedToken.expiresAt
        };
    });
}

async function runAuthTransaction(operation) {
    for (let attempt = 0; attempt < MAX_TRANSACTION_ATTEMPTS; attempt++) {
        try {
            return await prisma.$transaction(operation, {
                isolationLevel: Prisma.TransactionIsolationLevel.Serializable
            });
        } catch (error) {
            const canRetry =
                error instanceof Prisma.PrismaClientKnownRequestError &&
                error.code === "P2034" &&
                attempt + 1 < MAX_TRANSACTION_ATTEMPTS;

            if (!canRetry) {
                throw error;
            }
        }
    }
}

export { registerUser, loginUser, refreshTokens, logoutUser };
