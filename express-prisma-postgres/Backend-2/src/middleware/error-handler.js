import multer from "multer";
import { AppError } from "../lib/errors.js";

export function createErrorHandler(logger = console) {
  return (error, req, res, next) => {
    if (res.headersSent) return next(error);
    let status = 500;
    let code = "INTERNAL_ERROR";
    let message = "An unexpected error occurred.";

    if (error instanceof AppError) {
      ({ status, code, message } = error);
    } else if (error instanceof multer.MulterError) {
      status = error.code === "LIMIT_FILE_SIZE" ? 413 : 400;
      code = error.code;
      message = status === 413 ? "Avatar must be no larger than 5 MB." : "Invalid multipart upload.";
    } else if (error.code === "P2002") {
      status = 409;
      code = "EMAIL_EXISTS";
      message = "A user with this email already exists.";
    } else if (error.type === "entity.parse.failed") {
      status = 400;
      code = "INVALID_JSON";
      message = "Invalid JSON body.";
    } else if (error.type === "entity.too.large") {
      status = 413;
      code = "BODY_TOO_LARGE";
      message = "Request body is too large.";
    }

    if (status >= 500) {
      logger.error({ message: "Request failed.", requestId: req.id, error });
    }
    res.status(status).json({ error: { code, message, requestId: req.id } });
  };
}
