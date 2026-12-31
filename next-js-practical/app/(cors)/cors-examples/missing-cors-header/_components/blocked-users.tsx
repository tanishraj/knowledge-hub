"use client";

import { useEffect, useState } from "react";

interface User {
  id: number;
  name: string;
}

export default function BlockedUsersList() {
  const [users, setUsers] = useState<User[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchUsers() {
      try {
        const response = await fetch(
          "http://127.0.0.1:3000/cors-examples/missing-cors-header/api/users",
          {
            signal: controller.signal,
          },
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
      <p>
        As we know, origin contains protocol + hostname + port. If we change
        either of it, it will produce CORS error. For example: If your api
        allows https://localhost:3000 this URL to serve data, then you can not
        change anything in this. Changing anything inside the URL will cause
        CORS issue.
      </p>
      <ul>
        {users?.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
}
