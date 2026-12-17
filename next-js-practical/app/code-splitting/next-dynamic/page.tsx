"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

// Declare at module scope. The component loads when it first renders below.
const InvoicePreview = dynamic(() => import("./_components/invoice-preview"), {
  loading: () => <p role="status">Loading invoice preview...</p>,
});

export default function NextDynamicPage() {
  const [showPreview, setShowPreview] = useState(false);

  return (
    <main className="container mx-auto flex flex-col gap-4">
      <h1 className="text-2xl font-bold">Lazy component with next/dynamic</h1>
      <p>
        The invoice preview component loads when you first show it. Opening it
        again reuses the loaded module.
      </p>
      <button
        type="button"
        className="btn-primary self-start"
        aria-expanded={showPreview}
        onClick={() => setShowPreview((previous) => !previous)}
      >
        {showPreview ? "Hide preview" : "Show preview"}
      </button>

      {showPreview && <InvoicePreview />}
    </main>
  );
}
