import jwt from 'jsonwebtoken';
import { randomUUID, createHash } from "node:crypto";

const secret = process.env.JWT_SECRET;
const refreshSecret = process.env.JWT_REFRESH_SECRET;

if(!secret){
    throw new Error('JWT_SECRET is missing');
}

if(!refreshSecret){
    throw new Error('JWT_REFRESH_SECRET is missing');
}

const jwtConfig = {
    secret,
    algorithm: "HS256",
    expiresIn: 2 * 60
};

const refreshTokenConfig = {
    algorithm: "HS256",
    expiresIn: 7 * 24 * 60 * 60
}

function createAccessToken(userId){
    return jwt.sign(
        {},
        secret,
        {
            algorithm: jwtConfig.algorithm,
            subject: String(userId),
            expiresIn: jwtConfig.expiresIn,
        }
    )
}

function verifyAccessToken(token){
    return jwt.verify(token, secret, {
        algorithms: [jwtConfig.algorithm],
    })
}

function createRefreshToken(userId, expiresAt){
    const expiration = expiresAt
        ? Math.floor(expiresAt.getTime() / 1000)
        : Math.floor(Date.now() / 1000) + refreshTokenConfig.expiresIn;
    
    return jwt.sign({exp: expiration}, refreshSecret, {
        algorithm: refreshTokenConfig.algorithm,
        subject: String(userId),
        jwtid: randomUUID(),
    })
}

function verifyRefreshToken(token){
    return jwt.verify(token, refreshSecret, {
        algorithms: [refreshTokenConfig.algorithm],
    })
}

function hashRefreshToken(token){
    return createHash("sha256")
        .update(token)
        .digest("hex");
}

export {jwtConfig, refreshTokenConfig, createAccessToken, verifyAccessToken, createRefreshToken, verifyRefreshToken, hashRefreshToken};