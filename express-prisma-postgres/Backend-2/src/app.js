import express from "express";
import { randomUUID } from "node:crypto";
import { createUserRouter } from "./modules/user/user.routes.js";
import { uploadDirectory } from "./middleware/upload.js";
import { createErrorHandler } from "./middleware/error-handler.js";
import { AppError } from "./lib/errors.js";

export function createApp({ userService, logger = console }) {
  const app = express();
  app.disable("x-powered-by");
  app.use((req, res, next) => {
    req.id = randomUUID();
    res.setHeader("X-Request-Id", req.id);
    next();
  });

  app.use(express.json({ limit: "32kb" }));
  // Retain access to avatars created before the S3 migration.
  app.use("/uploads", express.static(uploadDirectory));

  app.use(createUserRouter(userService));
  app.use((req, res, next) => {
    next(new AppError("Route not found.", 404, "NOT_FOUND"));
  });
  app.use(createErrorHandler(logger));
  return app;
}
