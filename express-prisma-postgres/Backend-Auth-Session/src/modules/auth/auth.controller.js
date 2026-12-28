import {AppError} from "../../errors/app-error.js";
import {jwtConfig} from "./auth.token.js";
import * as authService from "./auth.service.js";

const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/"
}

async function registerUser(req, res) {
    const user = await authService.registerUser(req.body);

    return res.status(201).json({
        message: "User registered successfully.",
        user
    });
}

async function loginUser(req, res){
    const {user, accessToken, refreshToken, refreshExpiresAt} =
        await authService.loginUser(req.body);

    res.cookie("accessToken", accessToken, {
        ...cookieOptions,
        maxAge: jwtConfig.expiresIn * 1000,
    })

    res.cookie("refreshToken", refreshToken, {
        ...cookieOptions,
        path: '/api/auth',
        maxAge: Math.max(0, refreshExpiresAt.getTime() - Date.now()),
    })

    return res.status(200).json({
        message: 'User login successfully.',
        user
    });
}

async function logoutUser(req, res) {
    res.set("Cache-Control", "no-store");

    if (req.get("X-CSRF-Protection") !== "1") {
        return res.status(403).json({
            message: "Required request header is missing."
        });
    }

    try {
        await authService.logoutUser(req.cookies?.refreshToken);
    } finally {
        res.clearCookie("accessToken", cookieOptions);
        res.clearCookie("refreshToken", {...cookieOptions, path: "/api/auth"});
    }

    return res.status(200).json({
        message: "Logged out successfully"
    });
}

async function refreshAccessToken(req, res) {
    res.set("Cache-Control", "no-store");

    if (req.get("X-CSRF-Protection") !== "1") {
        return res.status(403).json({
            message: "Required request header is missing."
        });
    }

    let result;

    try {
        result = await authService.refreshTokens(req.cookies?.refreshToken);
    } catch (error) {
        if (error instanceof AppError && error.code === "UNAUTHENTICATED") {
            res.clearCookie("accessToken", cookieOptions);
            res.clearCookie("refreshToken", {...cookieOptions, path: "/api/auth"});
        }

        throw error;
    }

    res.cookie("accessToken", result.accessToken, {
        ...cookieOptions,
        maxAge: jwtConfig.expiresIn * 1000
    });

    res.cookie("refreshToken", result.refreshToken, {
        ...cookieOptions,
        path: "/api/auth",
        maxAge: Math.max(0, result.refreshExpiresAt.getTime() - Date.now())
    });

    return res.status(200).json({
        message: "Tokens refreshed successfully"
    });
}

export {registerUser, loginUser, logoutUser, refreshAccessToken}
