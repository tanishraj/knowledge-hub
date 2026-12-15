"use client";

import { useEffect, useState } from "react";

interface User {
  id: number;
  firstName: string;
  lastName: string;
}

export default function UserList() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<User[]>([]);

  useEffect(() => {
    const search = query.trim();
    if (!search) return;

    const timer = setTimeout(() => {
      fetch(`https://dummyjson.com/users/search?q=${encodeURIComponent(search)}`)
        .then((response) => response.json())
        .then((data) => setResults(data.users))
        .catch(console.error);
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div className="flex flex-col gap-4">
      <label htmlFor="user-search">Search users</label>
      <input
        id="user-search"
        type="search"
        value={query}
        onChange={(event) => {
          const value = event.target.value;
          setQuery(value);
          setResults([]);
        }}
        placeholder="Try Emily or John"
        className="w-full max-w-md rounded border px-3 py-2"
      />

      <ul>
        {query.trim() && results.map((user) => (
          <li key={user.id}>
            {user.firstName} {user.lastName}
          </li>
        ))}
      </ul>
    </div>
  );
}
