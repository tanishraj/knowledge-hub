import { Router } from "express";
import { createUserController } from "./user.controller.js";
import { upload, validateAvatar } from "../../middleware/upload.js";

export function createUserRouter(userService) {
  const userRouter = Router();
  const { createUser, listUsers } = createUserController(userService);

  userRouter.get("/users", listUsers);
  userRouter.post("/create-user", upload.single("avatar"), validateAvatar, createUser);

  return userRouter;
}
