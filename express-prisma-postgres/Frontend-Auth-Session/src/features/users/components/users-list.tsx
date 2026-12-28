"use client";

import { useUsers } from "../hooks/use-users";

export function UsersList() {
  const { users, error, loading } = useUsers();

  if (error) return <p className="text-sm text-red-600 dark:text-red-400">{error}</p>;
  if (loading || !users) return <p className="text-sm text-zinc-500">Loading users…</p>;

  return (
    <ul className="divide-y divide-zinc-200 overflow-hidden rounded-xl border border-zinc-200 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900">
      {users.map((user) => (
        <li key={user.id} className="flex items-center gap-4 px-4 py-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
            {(user.name ?? user.email)[0].toUpperCase()}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{user.name ?? "Unnamed user"}</p>
            <p className="truncate text-sm text-zinc-500">{user.email}</p>
          </div>
          <span className="hidden text-xs text-zinc-500 sm:block">
            Joined {new Date(user.createdAt).toLocaleDateString()}
          </span>
        </li>
      ))}
    </ul>
  );
}
