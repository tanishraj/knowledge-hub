import Invoice from "./_components/invoice";

export default function EagerImportPage() {
  return (
    <main className="container mx-auto flex flex-col gap-4">
      <h1 className="text-2xl font-bold">Eager import</h1>
      <p>
        The PDF library loads with this page, even if you never download an
        invoice.
      </p>

      <Invoice />
    </main>
  );
}
