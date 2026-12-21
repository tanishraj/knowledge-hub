import { prisma } from "../../lib/prisma.js";

export async function listTodos(req, res) {
  const todos = await prisma.todo.findMany({
    orderBy: { id: "asc" },
  });

  return res.status(200).json({ todos });
}

export async function createTodo(req, res) {
  const todo = await prisma.todo.create({
    data: res.locals.todoData,
  });

  return res.status(201).json(todo);
}

export async function updateTodo(req, res) {
  const todo = await prisma.todo.update({
    where: { id: res.locals.todoId },
    data: res.locals.todoData,
  });

  return res.status(200).json(todo);
}

export async function deleteTodo(req, res) {
  await prisma.todo.delete({
    where: { id: res.locals.todoId },
  });

  return res.status(200).json({
    message: "Todo deleted.",
  });
}
