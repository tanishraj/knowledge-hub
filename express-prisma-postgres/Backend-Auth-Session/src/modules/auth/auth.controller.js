import * as authService from "./auth.service.js";
import {sessionConfig, sessionCookieOptions} from "./auth.session.js";

async function registerUser(req, res) {
    const user = await authService.registerUser(req.body);

    return res.status(201).json({
        message: "User registered successfully.",
        user
    });
}

async function loginUser(req, res) {
    res.set("Cache-Control", "no-store");
    
    const {
        user,
        sessionToken,
        sessionExpiresAt
    } = await authService.loginUser(req.body);
    
    res.cookie(sessionConfig.cookieName, sessionToken, {
        ...sessionCookieOptions,
        maxAge: Math.max(
            0,
            sessionExpiresAt.getTime() - Date.now()
        )
    });
    
    return res.status(200).json({
        message: "User logged in successfully.",
        user
    });
}

async function logoutUser(req, res) {
    res.set("Cache-Control", "no-store");
    
    const token = req.cookies?.[sessionConfig.cookieName];
    
    await authService.logoutUser(token);
    
    res.clearCookie(sessionConfig.cookieName, sessionCookieOptions);
    
    return res.status(200).json({
        message: "Logged out successfully"
    });
}

export {registerUser, loginUser, logoutUser}
