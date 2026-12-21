export function validateTodoId(req, res, next, value) {
  const id = Number(value);

  if (!Number.isInteger(id) || id < 1 || id > 2147483647) {
    return res.status(400).json({
      message: "ID must be a positive PostgreSQL integer.",
    });
  }

  res.locals.todoId = id;
  next();
}

export function validateCreateTodo(req, res, next) {
  const { title } = req.body ?? {};

  if (typeof title !== "string" || !title.trim()) {
    return res.status(400).json({
      message: "Title must be a non-empty string.",
    });
  }

  res.locals.todoData = { title: title.trim() };
  next();
}

export function validateUpdateTodo(req, res, next) {
  const { title, completed } = req.body ?? {};
  const data = {};

  if (title !== undefined) {
    if (typeof title !== "string" || !title.trim()) {
      return res.status(400).json({
        message: "Title must be a non-empty string.",
      });
    }

    data.title = title.trim();
  }

  if (completed !== undefined) {
    if (typeof completed !== "boolean") {
      return res.status(400).json({
        message: "Completed must be a boolean.",
      });
    }

    data.completed = completed;
  }

  if (Object.keys(data).length === 0) {
    return res.status(400).json({
      message: "Provide title or completed to update.",
    });
  }

  res.locals.todoData = data;
  next();
}
