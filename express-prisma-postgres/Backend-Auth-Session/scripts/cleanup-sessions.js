import "dotenv/config";
import prisma from "../src/config/prisma.js";
import { sessionConfig } from "../src/modules/auth/auth.session.js";

const now = new Date();

const absoluteCutoff = new Date(
    now.getTime() - sessionConfig.absoluteTimeoutMs
);

try {
    const result = await prisma.session.deleteMany({
        where: {
            OR: [
                {
                    revokedAt: {
                        not: null
                    }
                },
                {
                    expiresAt: {
                        lte: now
                    }
                },
                {
                    createAt: {
                        lte: absoluteCutoff
                    }
                }
            ]
        }
    });
    
    console.log(`Deleted ${result.count} sessions.`);
} finally {
    await prisma.$disconnect();
}