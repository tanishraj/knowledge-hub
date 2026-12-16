import Invoice from "./_components/invoice";

export default function DynamicImportPage() {
  return (
    <main className="container mx-auto flex flex-col gap-4">
      <h1 className="text-2xl font-bold">Dynamic import</h1>
      <p>
        The PDF library loads when you first click Download invoice. Later clicks
        reuse the loaded module.
      </p>

      <Invoice />
    </main>
  );
}
