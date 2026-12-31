import argon2 from "argon2";
import jwt from "jsonwebtoken";
import {prisma, Prisma} from "../../config/prisma.js";

async function registerUser(req, res){
    const {name, email, password} = req.validatedBody;
    
    const existingUser = await prisma.user.findUnique({
        where: {email}
    })
    
    if(existingUser){
        return res.status(409).json({message: 'A user with that email already exists'});
    }
    
    const passwordHash = await argon2.hash(password, {type: argon2.argon2id});
    
    try {
        const user = await prisma.user.create({
            data: {
                name, email, passwordHash
            }, select: {
                id: true,
                name: true,
                email: true,
                createdAt: true,
            }
        });
        
        return res.status(201).json({message: 'User registered successfully.', user});
    } catch (error) {
        if(error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002'){
            return res.status(409).json({
                message: 'A user with that email already exists',
            })
        }
        
        throw error;
    }
}

async function loginUser(req, res){
    const {email, password} = req.validatedBody;
    const user = await prisma.user.findUnique({
        where: {email},
        select: {
            id: true,
            name: true,
            email: true,
            passwordHash: true,
            createdAt: true,
            updatedAt: true,
        }
    })
    
    if(!user){
        return res.status(401).json({message: 'Invalid email or password'});
    }
    
    const passwordMatches = await argon2.verify(user.passwordHash, password);
    
    if(!passwordMatches){
        return res.status(401).json({message: 'Invalid email or password'});
    }
    
    const accessToken = jwt.sign({},
        process.env.JWT_SECRET,
        {
            algorithm: 'HS256',
            subject: String(user.id),
            expiresIn: '2m'
        });
    
    return res.status(200).json({
        message: 'User login successfully.',
        accessToken,
        tokenType: 'Bearer',
        expiresIn: 120,
        user: {
            id: user.id,
            name: user.name,
            email: user.email
        }
    });
}

export { registerUser, loginUser}