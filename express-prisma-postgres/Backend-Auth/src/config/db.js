import {prisma} from "./prisma.js";

async function checkDB(){
    await prisma.$queryRaw`SELECT 1`;
    console.log("Connected to DB!");
}

export {checkDB}