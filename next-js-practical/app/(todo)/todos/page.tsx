"use client";

import { useState } from "react";
import { useTodos } from "./_components/todo-provider";

export default function TodosPage() {
  const [title, setTitle] = useState("");
  const { addTodo } = useTodos();

  return (
    <main className="container mx-auto flex flex-col gap-4">
      <h1>Todo App</h1>

      <form
        className="flex flex-1 gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          addTodo(title);
        }}
      >
        <input
          className="border py-1 px-2"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Enter a task"
          required
        />

        <button className="btn-primary" type="submit">
          Add todo
        </button>
      </form>
    </main>
  );
}
