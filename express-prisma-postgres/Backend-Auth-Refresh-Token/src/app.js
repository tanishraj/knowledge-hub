import express from 'express';
import cookieParser from 'cookie-parser';
import userRoutes from "./modules/user/user.routes.js";
import authRoutes from "./modules/auth/auth.routes.js";
import {errorHandler} from "./middleware/error.middleware.js";

const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({extended: false}));
app.use(cookieParser());

// Routes
app.use('/api/user', userRoutes);
app.use('/api/auth', authRoutes);

// Errors
app.use(errorHandler);

export default app;