"use client";

import { useSearchParams } from "next/navigation";

export default function Page2() {
  const searchParams = useSearchParams();
  const name = searchParams.get("name");
  const role = searchParams.get("role");

  return (
    <div>
      <h1>Page-2 (Profile Page) CLIENT COMPONENT</h1>

      <div>
        <p>Name: {name}</p>
        <p>Role: {role}</p>
      </div>
    </div>
  );
}
