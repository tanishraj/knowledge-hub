"use client";

import { useState } from "react";

type CacheExampleProps = {
  title: string;
  src: string;
  cacheControl: string;
  description: string;
};

type DemoResponse = {
  generatedAt: string;
  responseId: string;
};

export default function CacheExample({
  title,
  src,
  cacheControl,
  description,
}: CacheExampleProps) {
  const [data, setData] = useState<DemoResponse | null>(null);
  const [status, setStatus] = useState("No response yet.");
  const [loading, setLoading] = useState(false);

  async function loadResponse() {
    setLoading(true);

    try {
      const response = await fetch(src);

      if (!response.ok) {
        throw new Error("Could not load the response. Try again.");
      }

      const result: DemoResponse = await response.json();

      setStatus(
        result.responseId === data?.responseId
          ? "Same response as the previous click: reused from cache."
          : "New response from the server.",
      );
      setData(result);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Request failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="space-y-3 rounded border border-gray-300 p-4">
      <h2 className="text-xl font-bold">{title}</h2>
      <pre className="overflow-x-auto">
        <code>Cache-Control: {cacheControl}</code>
      </pre>
      <p>{description}</p>
      <button
        type="button"
        onClick={loadResponse}
        disabled={loading}
        className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
      >
        {loading ? "Loading..." : "Fetch response"}
      </button>
      <p role="status">{status}</p>
      {data && (
        <dl className="space-y-1 break-all text-sm">
          <dt className="font-bold">Generated at (UTC)</dt>
          <dd>{data.generatedAt}</dd>
          <dt className="font-bold">Response ID</dt>
          <dd>{data.responseId}</dd>
        </dl>
      )}
    </section>
  );
}
