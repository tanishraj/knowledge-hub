import jwt from 'jsonwebtoken';
import {errorHandler} from "../../middlewares/error-handler.js";

const jwtSecret = process.env.JWT_SECRET;

if(!jwtSecret) {
    throw new Error("JWT_SECRET is missing");
}

export function authenticate(req, res, next) {
    const authorization = req.headers.authorization;
    const match = authorization?.match(/^Bearer\s+(\S+)$/i);
    
    if(!match) {
        return res
            .set('WWW-Authenticate', 'Bearer')
            .status(401)
            .json({message: 'Access token is required'});
    }
    
    let payload;
    
    try{
        payload = jwt.verify(match[1], jwtSecret, {algorithms: ['HS256']});
    } catch (error) {
        return res
            .set('WWW-Authenticate', 'Bearer error="invalid_token"')
            .status(401)
            .json({message: 'Invalid or expired access token'});
    }
    
    if (
        typeof payload !== 'object' ||
        payload === null ||
        typeof payload.sub !== 'string'
    ) {
        return res
            .set('WWW-Authenticate', 'Bearer error="invalid_token"')
            .status(401)
            .json({ message: 'Invalid access token' });
    }
    
    req.auth = {
        userId: payload.sub,
    };
    
    next();
}