"use client";

import { useEffect, useState } from "react";

interface User {
  id: number;
  name: string;
}

export default function JsonPlaceholderUsers() {
  const [users, setUsers] = useState<User[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchUsers() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error(`Request failed: ${response.status}`);
        }

        const users: User[] = await response.json();

        if (!controller.signal.aborted) {
          setUsers(users);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(error instanceof Error ? error.message : "Request failed!");
        }
      }
    }

    void fetchUsers();

    return () => controller.abort();
  }, []);

  if (error) return <p>Error: {error}</p>;
  if (users === null) return <p>Loading users...</p>;

  return (
    <div className="container mx-auto">
      <ul>
        {users?.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
}
