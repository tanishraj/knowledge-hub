import prisma from "./prisma.js";

async function checkDB(){
    await prisma.$queryRaw`SELECT 1`;
    console.log("Database connection successful")
}

export default checkDB;