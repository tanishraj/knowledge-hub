import Link from "next/link";
import { Suspense } from "react";

type ReportPageProps = {
  searchParams: Promise<{ report?: string | string[] }>;
};

async function SelectedReport({ searchParams }: ReportPageProps) {
  const { report } = await searchParams;

  // Only import the component selected by the URL.
  if (report === "sales") {
    const { default: SalesReport } = await import("./_components/sales-report");
    return <SalesReport />;
  }

  if (report === "inventory") {
    const { default: InventoryReport } = await import(
      "./_components/inventory-report"
    );
    return <InventoryReport />;
  }

  return <p>Choose a report. Neither report is imported by this render yet.</p>;
}

export default function ServerComponentImportPage({
  searchParams,
}: ReportPageProps) {
  return (
    <main className="container mx-auto flex flex-col gap-4">
      <h1 className="text-2xl font-bold">Server Component dynamic imports</h1>
      <p>
        Select a report. Next.js imports and renders it on the server, then sends
        its output to the browser. The component&apos;s JavaScript stays on the
        server.
      </p>

      <nav aria-label="Report selection" className="flex gap-4">
        <Link
          href="/code-splitting/server-component-import"
          prefetch={false}
          className="text-blue-500 underline"
        >
          Reset
        </Link>
        <Link
          href="?report=sales"
          prefetch={false}
          className="text-blue-500 underline"
        >
          Sales report
        </Link>
        <Link
          href="?report=inventory"
          prefetch={false}
          className="text-blue-500 underline"
        >
          Inventory report
        </Link>
      </nav>

      <Suspense fallback={<p>Loading report...</p>}>
        <SelectedReport searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
