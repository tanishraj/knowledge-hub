"use client";

import { useState } from "react";

export default function ClientComponentCounter() {
  const [count, setCount] = useState(0);

  return (
    <section className="space-y-2">
      <h2 className="text-xl font-bold">Client Component</h2>
      <ul className="list-disc space-y-1 pl-6">
        <li>Add &quot;use client&quot; at the top of the file.</li>
        <li>Use Client Components for interactive UI, such as this counter.</li>
        <li>They use state and event handlers, such as useState and onClick.</li>
        <li>
          Next.js can render their initial HTML on the server. Their JavaScript
          then makes them interactive in the browser (hydration).
        </li>
      </ul>
      <p>Count: {count}</p>
      <button
        type="button"
        onClick={() => setCount((current) => current + 1)}
        className="rounded border px-4 py-2"
      >
        Increase count
      </button>
    </section>
  );
}
