import { Router } from "express";
import { createUser, listUsers } from "./user.controller.js";
import { upload } from "../../middleware/upload.js";

const userRouter = Router();

userRouter.get("/users", listUsers);
userRouter.post("/create-user", upload.single("avatar"), createUser);

export { userRouter };
