import jwt from "jsonwebtoken";
import {verifyAccessToken} from "./auth.token.js";

function requireAuth(req, res, next){
    const token = req.cookies?.accessToken;
    
    if( !token || typeof token !== "string"){
        return res.status(401).json({
            message: 'You are unauthorized',
        })
    }
    
    let payload;
    try{
        payload = verifyAccessToken(token);
    }catch (err){
        if(err instanceof jwt.JsonWebTokenError){
            return res.status(401).json({
                message: 'Invalid or expired access token'
            })
        }
        
        return next(err);
    }
    
    const userId = Number(payload?.sub);
    
    if(typeof payload.sub !== 'string' || !Number.isSafeInteger(userId) || userId <= 0){
        return res.status(401).json({
            message: "Invalid access token"
        });
    }
    
    req.auth = {userId};
    
    return next();
}

export {requireAuth}