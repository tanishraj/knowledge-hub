export default async function PhotoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <main className="flex flex-col gap-4 container mx-auto">
      <h1 className="text-2xl font-bold">Photo {id}</h1>
      <p>This is the full photo page.</p>
    </main>
  );
}
