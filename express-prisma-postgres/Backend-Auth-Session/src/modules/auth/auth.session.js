import {randomBytes, createHash} from "node:crypto";

// const sessionConfig = {
//     cookieName: "sessionToken",
//     idleTimeoutMs: 30 * 60 * 1000, // 30 mins
//     absoluteTimeoutMs: 7 * 24 * 60 * 60 * 1000, // 7 days
//     renewalIntervalMs: 5 * 60 * 1000, // 5 mins
//     rotationIntervalMs: 15 * 60 * 1000 // 15 minutes
//     rotationGraceMs: 5 * 1000 // 5 seconds
// }

const sessionConfig = {
    cookieName: "sessionToken",
    idleTimeoutMs: 30 * 1000,
    absoluteTimeoutMs: 2 * 60 * 1000,
    renewalIntervalMs: 5 * 1000,
    rotationIntervalMs: 30 * 1000, // 30 seconds
    rotationGraceMs: 5 * 1000 // 5 seconds
};

const sessionCookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/"
}

function createSessionToken(){
    return randomBytes(32).toString("hex");
}

function hashSessionToken(token){
    return createHash("sha256")
        .update(token)
        .digest('hex')
}

export { sessionConfig, sessionCookieOptions, hashSessionToken, createSessionToken }