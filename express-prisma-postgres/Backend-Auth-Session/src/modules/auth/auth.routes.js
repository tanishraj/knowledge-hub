import {Router} from "express";
import {loginUser, logoutUser, registerUser} from "./auth.controller.js";
import {validateSchema} from "../../middleware/validate.middleware.js";
import {loginSchema, registerSchema} from "./auth.validation.js";
import {requireCsrfProtection} from "../../middleware/csrf.middleware.js";
import {registrationIpLimiter, loginAccountLimiter, loginIpLimiter} from "./auth.ratelimit.js";

const authRoutes = Router();

authRoutes.post('/register', requireCsrfProtection, registrationIpLimiter, validateSchema(registerSchema), registerUser);
authRoutes.post('/login', requireCsrfProtection, loginIpLimiter, validateSchema(loginSchema), loginAccountLimiter, loginUser);
authRoutes.post('/logout', requireCsrfProtection, logoutUser);

export default authRoutes;