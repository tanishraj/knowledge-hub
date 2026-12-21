import express from "express";
import { userRouter } from "./modules/user/user.routes.js";
import { uploadDirectory } from "./middleware/upload.js";

const app = express();

app.use(express.json());
app.use("/uploads", express.static(uploadDirectory));

// Routes
app.use(userRouter);

export { app };
