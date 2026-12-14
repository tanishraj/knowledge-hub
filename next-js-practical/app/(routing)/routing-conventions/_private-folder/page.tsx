export default function PrivatePage() {
  return (
    <div className="flex flex-col gap-4 container mx-auto">
      <h1 className="text-2xl font-bold">Private Page</h1>
      <p>This page is not reachable since its inside the private folder.</p>
      <p>It will redirect to 404 page.</p>
    </div>
  );
}
