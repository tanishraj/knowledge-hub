import argon2 from "argon2";
import jwt from 'jsonwebtoken';
import {randomUUID} from "node:crypto";
import prisma, {Prisma} from "../../config/prisma.js";
import {jwtConfig, refreshTokenConfig, createAccessToken, createRefreshToken, verifyRefreshToken, hashRefreshToken} from "./auth.token.js";
import {rotateRefreshToken} from "./auth.service.js";

const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/"
}

async function registerUser(req, res){
    const {name, email, password} = req.body;

    const existingUser = await prisma.user.findUnique({
        where: { email }
    })

    if(existingUser){
        return res.status(409).json({
            message: "User already exists"
        })
    }

    const passwordHash = await argon2.hash(password);

    try {
        const user = await prisma.user.create({
            data: {
                name, email, passwordHash
            }, select: {
                id: true,
                name: true,
                email: true,
            }
        })

        return res.status(201).json({message: 'User registered successfully.', user});
    } catch (error) {
        if(error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002'){
            return res.status(409).json({
                message: 'A user with this email already exists',
            })
        }

        throw error;
    }
}

async function loginUser(req, res){
    const {email, password} = req.body;

    const user = await prisma.user.findUnique({
        where: { email }
    })

    if(!user){
        return res.status(401).json({message: 'Invalid email or password'});
    }

    const passwordMatches = await argon2.verify(user.passwordHash, password);

    if(!passwordMatches) {
        return res.status(401).json({message: 'Invalid email or password'});
    }

    const accessToken = createAccessToken(user.id);
    const refreshToken = createRefreshToken(user.id);

    const refreshPayload = verifyRefreshToken(refreshToken);
    await prisma.refreshToken.create({
        data: {
            id: refreshPayload.jti,
            userId: user.id,
            tokenHash: hashRefreshToken(refreshToken),
            familyId: randomUUID(),
            expiresAt: new Date(refreshPayload.exp * 1000)
        }
    });

    res.cookie("accessToken", accessToken, {
        ...cookieOptions,
        maxAge: jwtConfig.expiresIn * 1000,
    })

    res.cookie("refreshToken", refreshToken, {
        ...cookieOptions,
        path: '/api/auth',
        maxAge: refreshTokenConfig.expiresIn * 1000,
    })

    return res.status(200).json({
        message: 'User login successfully.',
        user: {
            id: user.id,
            name: user.name,
            email: user.email
        }
    });
}

async function logoutUser(req, res){
    res.clearCookie("accessToken", cookieOptions);
    res.clearCookie("refreshToken", {...cookieOptions, path: '/api/auth'});

    return res.status(200).json({
        message: 'Logged out successfully',
    })
}

async function refreshAccessToken(req, res, next){
    res.set("Cache-Control", "no-store");

    if(req.get("X-CSRF-Protection") !== "1"){
        return res.status(403).json({
            message: 'Required request header is missing.',
        })
    }

    const token = req.cookies?.refreshToken;

    if (typeof token !== "string" || !token) {
        return res.status(401).json({
            message: "Refresh token is missing"
        });
    }

    let payload;

    try{
        payload = verifyRefreshToken(token);
    } catch (error){
        if (error instanceof jwt.JsonWebTokenError) {
            return res.status(401).json({
                message: "Invalid or expired refresh token"
            });
        }

        return next(error);
    }

    const userId = Number(payload?.sub);

    if (
        typeof payload?.sub !== "string" ||
        typeof payload?.jti !== "string" ||
        !payload.jti ||
        !Number.isSafeInteger(userId) ||
        userId <= 0
    ) {
        return res.status(401).json({
            message: "Invalid refresh token"
        });
    }

    const result = await rotateRefreshToken(token, userId, payload.jti);

    if (!result) {
        res.clearCookie("accessToken", cookieOptions);
        res.clearCookie("refreshToken", {...cookieOptions, path: "/api/auth"});

        return res.status(401).json({
            message: "Refresh token is no longer active. Please log in again."
        });
    }

    const accessToken = createAccessToken(result.userId);

    res.cookie("accessToken", accessToken, {
        ...cookieOptions,
        maxAge: jwtConfig.expiresIn * 1000,
    })

    res.cookie("refreshToken", result.refreshToken, {
        ...cookieOptions,
        path: '/api/auth',
        maxAge: Math.max(0, result.expiresAt.getTime() - Date.now()),
    })

    return res.status(200).json({
        message: "Tokens refreshed successfully"
    });
}

export {registerUser, loginUser, logoutUser, refreshAccessToken}
