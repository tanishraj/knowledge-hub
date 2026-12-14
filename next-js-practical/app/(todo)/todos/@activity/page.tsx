"use client";

import { useTodos } from "../_components/todo-provider";

export default function ActivityPage() {
  const { activities } = useTodos();

  return (
    <section>
      <h2 className="font-bold text-lg">Recent activity</h2>

      {activities.length === 0 && <p>No activity yet.</p>}

      <ul>
        {activities.map((message, index) => (
          <li key={index}>{message}</li>
        ))}
      </ul>
    </section>
  );
}
