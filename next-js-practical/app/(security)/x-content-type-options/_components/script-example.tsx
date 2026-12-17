"use client";

import Script from "next/script";
import { useState } from "react";

type ScriptExampleProps = {
  title: string;
  src: string;
  nosniff: boolean;
};

export default function ScriptExample({
  title,
  src,
  nosniff,
}: ScriptExampleProps) {
  const [status, setStatus] = useState("Waiting for the browser...");

  return (
    <section className="space-y-3 rounded border border-gray-300 p-4">
      <h2 className="text-xl font-bold">{title}</h2>
      <pre className="overflow-x-auto"><code>{`Content-Type: text/plain
X-Content-Type-Options: ${nosniff ? "nosniff" : "(not set)"}`}</code></pre>
      <p>Expected: {nosniff ? "blocked" : "executes"}.</p>
      <p role="status">Browser result: {status}</p>

      <Script
        src={src}
        strategy="afterInteractive"
        onReady={() => setStatus("Script executed successfully.")}
        onError={() => setStatus("Blocked or failed to load. Check Console for the reason.")}
      />
    </section>
  );
}
