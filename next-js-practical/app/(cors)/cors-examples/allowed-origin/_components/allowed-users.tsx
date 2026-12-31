"use client";

import { useEffect, useState } from "react";

interface User {
  id: number;
  name: string;
}

export default function AllowedUsers() {
  const [users, setUsers] = useState<User[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadUsers() {
      try {
        const response = await fetch(
          "http://127.0.0.1:3000/cors-examples/allowed-origin/api/users",
          { signal: controller.signal, credentials: "omit" },
        );

        if (!response.ok) throw new Error(`Request failed: ${response.status}`);

        const data: User[] = await response.json();

        if (!controller.signal.aborted) setUsers(data);
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(error instanceof Error ? error.message : "Request failed");
        }
      }
    }

    void loadUsers();
    return () => controller.abort();
  }, []);

  if (error) return <p role="alert">Error: {error}</p>;
  if (users === null) return <p role="status">Loading users...</p>;

  return (
    <div className="space-y-2">
      <p role="status">Success: the browser can read the API response.</p>
      <ul className="list-disc pl-6">
        {users.map((user) => <li key={user.id}>{user.name}</li>)}
      </ul>
    </div>
  );
}
