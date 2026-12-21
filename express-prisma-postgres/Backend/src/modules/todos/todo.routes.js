import { Router } from "express";
import {
  createTodo,
  deleteTodo,
  listTodos,
  updateTodo,
} from "./todo.controller.js";
import {
  validateCreateTodo,
  validateTodoId,
  validateUpdateTodo,
} from "./todo.validation.js";

const todoRouter = Router();

todoRouter.param("id", validateTodoId);

todoRouter.get("/todos", listTodos);
todoRouter.post("/create", validateCreateTodo, createTodo);
todoRouter.patch("/update/:id", validateUpdateTodo, updateTodo);
todoRouter.delete("/delete/:id", deleteTodo);

export { todoRouter };
