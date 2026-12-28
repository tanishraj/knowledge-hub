import {Router} from "express";
import {getUsers} from "./user.controller.js";
import {requireAuth} from "../auth/auth.middleware.js";

const userRoutes = Router();

userRoutes.get('/', requireAuth, getUsers);

export default userRoutes;