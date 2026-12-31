import {PrismaPg} from "@prisma/adapter-pg";
import {PrismaClient, Prisma} from "../../generated/prisma/index.js"

if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is missing in env file.");
}

const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL,
})

const prisma = new PrismaClient({adapter});

export {prisma, Prisma};