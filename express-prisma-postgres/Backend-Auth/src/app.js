import express from 'express';
import cors from 'cors';
import {authRoutes} from "./modules/auth/auth.routes.js";
import {userRoutes} from "./modules/user/user.routes.js";
import {errorHandler} from "./middlewares/error-handler.js";

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Routes
app.use('/api/user', userRoutes);
app.use('/api/auth', authRoutes);

// Unmatched requests receives 404
app.use((req, res) => {
    return res.status(404).json({
        message: 'Route not found',
    });
})

app.use(errorHandler);

export { app };