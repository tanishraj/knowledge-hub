"use client";

import { useTodos } from "../_components/todo-provider";

export default function Tasks() {
  const { todos, toggleTodo, deleteTodo } = useTodos();

  return (
    <section>
      <h2 className="font-bold text-lg">Task List</h2>

      <ul className="flex flex-col gap-1">
        {todos.map((todo) => (
          <li className="flex gap-2" key={todo.id}>
            <label className="flex gap-2">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo)}
              />

              <span className={todo.completed ? "line-through" : ""}>
                {todo.title}
              </span>
            </label>
            <button
              className="text-red-500"
              onClick={() => deleteTodo(todo.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
