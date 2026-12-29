import {rateLimit} from 'express-rate-limit';

const commonOptions = {
    standardHeaders: 'draft-8',
    legacyHeaders: false
}

const loginIpLimiter = rateLimit({
    ...commonOptions,
    windowMs: 15 * 60 * 1000,
    limit: 30,
    identifier: "login-ip",
    message: {
        message: "Too many login requests. Please try again later."
    }
});

const loginAccountLimiter = rateLimit({
    ...commonOptions,
    windowMs: 15 * 60 * 1000,
    limit: 10,
    identifier: "login-account",
    keyGenerator: (req) => req.body.email.toLowerCase(),
    message: {
        message: "Too many login requests for this account. Please try again later."
    }
});

const registrationIpLimiter = rateLimit({
    ...commonOptions,
    windowMs: 60 * 60 * 1000,
    limit: 5,
    identifier: "registration-ip",
    message: {
        message: "Too many registration requests. Please try again later."
    }
});

export {
    loginIpLimiter,
    loginAccountLimiter,
    registrationIpLimiter
};
