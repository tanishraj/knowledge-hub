import {Router} from "express";
import {loginUser, logoutUser, registerUser, refreshAccessToken} from "./auth.controller.js";
import {validateSchema} from "../../middleware/validate.middleware.js";
import {loginSchema, registerSchema} from "./auth.validation.js";

const authRoutes = Router();

authRoutes.post('/register', validateSchema(registerSchema), registerUser);
authRoutes.post('/login', validateSchema(loginSchema), loginUser);
authRoutes.post("/refresh", refreshAccessToken);
authRoutes.post('/logout', logoutUser);


export default authRoutes;