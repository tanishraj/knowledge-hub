import {Router} from "express";
import {registerUser, loginUser} from "./auth.controller.js";
import {registerSchema, loginSchema} from "./auth.validation.js";
import {validateBody} from "../../middlewares/validation-body.js";

const authRoutes = Router();

authRoutes.post("/register", validateBody(registerSchema), registerUser);
authRoutes.post("/login", validateBody(loginSchema), loginUser);

export {authRoutes}