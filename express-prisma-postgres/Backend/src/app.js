import express from "express";
import { todoRouter } from "./modules/todos/todo.routes.js";
import { errorHandler } from "./middleware/error-handler.js";
import { notFound } from "./middleware/not-found.js";

const app = express();

app.use(express.json());
app.use(todoRouter);
app.use(notFound);
app.use(errorHandler);

export { app };
