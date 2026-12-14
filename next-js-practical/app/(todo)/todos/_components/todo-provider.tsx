"use client";

import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

type Todo = {
  id: number;
  title: string;
  completed: boolean;
};

type TodoContextValue = {
  todos: Todo[];
  activities: string[];
  addTodo: (title: string) => Promise<void>;
  toggleTodo: (todo: Todo) => Promise<void>;
  deleteTodo: (id: number) => Promise<void>;
};

type ProviderProps = {
  children: ReactNode;
};

const TodosContext = createContext<TodoContextValue | null>(null);

export function TodoProvider({ children }: ProviderProps) {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [activities, setActivities] = useState<string[]>([]);

  async function getActivities(): Promise<string[]> {
    const response = await fetch("/api/activity", {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Unable to load activities");
    }

    return response.json();
  }

  useEffect(() => {
    fetch("/api/todos", { cache: "no-store" })
      .then((response) => response.json())
      .then((data) => setTodos(data))
      .catch(console.error);

    getActivities().then(setActivities).catch(console.error);
  }, []);

  async function addTodo(title: string) {
    if (!title.trim()) return;

    const response = await fetch("/api/todos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title: title.trim() }),
    });

    if (!response.ok) throw new Error("Unable to add todo");

    const newTodo: Todo = await response.json();

    setTodos((current) => [...current, newTodo]);
    getActivities().then(setActivities).catch(console.error);
  }

  async function toggleTodo(todo: Todo) {
    console.log(todo);
    const response = await fetch(`/api/todos/${todo.id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        completed: !todo.completed,
      }),
    });

    if (!response.ok) return;

    const updatedTodo = await response.json();

    setTodos((current) =>
      current.map((item) => (item.id === updatedTodo.id ? updatedTodo : item)),
    );
    getActivities().then(setActivities).catch(console.error);
  }

  async function deleteTodo(id: number) {
    const response = await fetch(`/api/todos/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) return;

    setTodos((current) => current.filter((todo) => todo.id !== id));
    getActivities().then(setActivities).catch(console.error);
  }

  return (
    <TodosContext.Provider
      value={{ todos, activities, addTodo, toggleTodo, deleteTodo }}
    >
      {children}
    </TodosContext.Provider>
  );
}

export function useTodos() {
  const context = useContext(TodosContext);

  if (context === null) {
    throw new Error("useTodos must be used inside TodosProvider");
  }

  return context;
}
