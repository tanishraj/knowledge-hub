"use client";

import { useSearchParams } from "next/navigation";

export default function Page2() {
  const searchParams = useSearchParams();
  const name = searchParams.get("name");
  const role = searchParams.get("role");

  return (
    <div className="flex flex-col gap-4 container mx-auto">
      <h1 className="text-2xl font-bold">
        Page-2 (Profile Page) CLIENT COMPONENT
      </h1>

      <div>
        <p>Name: {name}</p>
        <p>Role: {role}</p>
      </div>
    </div>
  );
}
