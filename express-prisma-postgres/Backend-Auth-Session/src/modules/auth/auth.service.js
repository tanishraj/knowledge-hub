import prisma, { Prisma } from "../../config/prisma.js";
import {
    createRefreshToken,
    verifyRefreshToken,
    hashRefreshToken
} from "./auth.token.js";

async function rotateRefreshToken(token, userId, tokenId) {
    const tokenHash = hashRefreshToken(token);
    
    for (let attempt = 0; attempt < 3; attempt++) {
        try {
            return await prisma.$transaction(async (tx) => {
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
            }, {
                isolationLevel: Prisma.TransactionIsolationLevel.Serializable
            });
        } catch (error) {
            const canRetry =
                error instanceof Prisma.PrismaClientKnownRequestError &&
                error.code === "P2034" &&
                attempt < 2;
            
            if (!canRetry) {
                throw error;
            }
        }
    }
}

export { rotateRefreshToken };
