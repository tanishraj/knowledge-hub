import {Router} from "express";
import {getUsers} from "./user.controller.js";
import {authenticate} from "../auth/auth.middleware.js";

const userRoutes = Router();

userRoutes.get("/", authenticate, getUsers);


export { userRoutes };