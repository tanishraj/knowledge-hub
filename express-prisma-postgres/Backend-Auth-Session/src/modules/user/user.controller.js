import prisma from "../../config/prisma.js";

async function getUsers(req, res){
    const users = await prisma.user.findMany({
        select:{
            id: true,
            name: true,
            email: true,
            createdAt: true,
            updatedAt: true,
        }
    });
    return res
        .status(200)
        .json({
            data: { users}
        });
}

export {getUsers};
