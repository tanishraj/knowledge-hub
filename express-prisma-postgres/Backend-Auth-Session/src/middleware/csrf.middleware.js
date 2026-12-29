import { AppError } from "../errors/app-error.js";

function requireCsrfProtection(req, res, next) {
    res.set("Cache-Control", "no-store");
    
    if (req.get("X-CSRF-Protection") !== "1") {
        throw new AppError(
            "FORBIDDEN",
            "Required request header is missing or invalid."
        );
    }
    
    return next();
}

export { requireCsrfProtection };