import {sessionConfig, sessionCookieOptions} from "./auth.session.js";
import * as authService from './auth.service.js';

async function requireAuth(req, res, next){
    res.set("Cache-Control", "no-store");
    
    const token = req.cookies?.[sessionConfig.cookieName];
    
    const {userId, sessionId, sessionExpiresAt} = await authService.authenticateSession(token);
    
    req.auth = {
        userId,
        sessionId
    };
    
    res.cookie(sessionConfig.cookieName, token, {
        ...sessionCookieOptions,
        maxAge: Math.max(
            0,
            sessionExpiresAt.getTime() - Date.now()
        )
    });
    
    return next();
}

export { requireAuth }