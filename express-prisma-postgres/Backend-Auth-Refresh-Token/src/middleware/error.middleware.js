import {AppError} from "../errors/app-error.js";

const statusByCode = {
    INVALID_INPUT: 400,
    UNAUTHENTICATED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    CONFLICT: 409
}

function errorHandler(error, req, res, next) {
    if(res.headersSent) {
        return next(error);
    }
    
    const status = error instanceof AppError
        ? statusByCode[error.code]
        : undefined;
    
    if (Number.isInteger(status)) {
        return res.status(status).json({
            message: error.message
        });
    }
    
    if (error.type === "entity.parse.failed") {
        return res.status(400).json({
            message: "Invalid JSON request body"
        });
    }
    
    if (error.type === "entity.too.large") {
        return res.status(413).json({
            message: "Request body is too large"
        });
    }
    
    console.error("Unhandled request error:", error);
    
    return res.status(500).json({
        message: "Internal server error"
    });
}

export { errorHandler };