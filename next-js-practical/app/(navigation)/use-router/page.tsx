"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface User {
  id: number;
  name: string;
  email: string;
}

export default function UseRouterPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    const controller = new AbortController();

    async function loadUsers() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
          {
            cache: "no-store",
            signal: controller.signal,
          },
        );

        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }

        const data: User[] = await response.json();

        if (!controller.signal.aborted) setUsers(data);
      } catch {
        if (!controller.signal.aborted) {
          setError("Unable to load users. Refresh the page to try again.");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadUsers();

    return () => controller.abort();
  }, []);

  return (
    <div className="container mx-auto">
      <h1 className="text-2xl font-bold">Navigate using useRouter</h1>
      <p>Click a user to navigate using router.push().</p>
      <div>
        <h2 className="text-lg font-bold">Users List</h2>
        {loading && <p role="status">Loading users...</p>}
        {error && <p role="alert">{error}</p>}
        <ul>
          {users.map((user) => (
            <li key={user.id}>
              <button
                type="button"
                className="underline text-blue-500"
                onClick={() =>
                  router.push(`/nested-dynamic-segment/users/${user.id}`)
                }
              >
                {user.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
