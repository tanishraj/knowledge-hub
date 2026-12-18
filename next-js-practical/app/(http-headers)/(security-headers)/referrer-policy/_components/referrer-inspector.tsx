"use client";

import { useState } from "react";

export default function ReferrerInspector() {
  const [result, setResult] = useState("No request yet.");
  const [loading, setLoading] = useState(false);

  async function inspectReferrer() {
    setLoading(true);

    try {
      const response = await fetch("/referrer-policy/inspect");

      if (!response.ok) throw new Error("Could not inspect the request.");

      const data: { referer: string | null } = await response.json();
      setResult(`Referer received:\n${data.referer ?? "(not sent)"}`);
    } catch (error) {
      setResult(error instanceof Error ? error.message : "Request failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="space-y-3 p-4">
      <h1 className="text-lg font-bold">What does the API receive?</h1>
      <button
        type="button"
        onClick={inspectReferrer}
        disabled={loading}
        className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
      >
        {loading ? "Sending..." : "Send request"}
      </button>
      <p role="status" className="whitespace-pre-wrap break-all">
        {result}
      </p>
    </main>
  );
}
