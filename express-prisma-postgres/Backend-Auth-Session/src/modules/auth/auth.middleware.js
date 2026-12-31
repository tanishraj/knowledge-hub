import {sessionConfig, sessionCookieOptions} from "./auth.session.js";
import * as authService from './auth.service.js';

async function requireAuth(req, res, next){
    res.set("Cache-Control", "no-store");
    
    const token = req.cookies?.[sessionConfig.cookieName];
    
    const {userId, sessionId, replacementToken, sessionAbsoluteExpiresAt} = await authService.authenticateSession(token);
    
    req.auth = {
        userId,
        sessionId
    };
    
    if (replacementToken) {
        res.cookie(
            sessionConfig.cookieName,
            replacementToken,
            {
                ...sessionCookieOptions,
                expires: sessionAbsoluteExpiresAt
            }
        );
    }
    
    return next();
}

export { requireAuth }