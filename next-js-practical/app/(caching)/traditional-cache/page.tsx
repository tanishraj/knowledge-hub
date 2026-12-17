import CacheModesTable from "./_components/cache-modes-table";

export default async function TranditionalCache() {
  const response = await fetch(
    "https://www.worldclock.com/?wc_api=time&tz=Asia%2FDubai",
    {
      cache: "force-cache",
      next: {
        revalidate: 3600,
        tags: ["time"],
      },
    },
  );

  if (!response.ok) {
    throw new Error("Failed to fetch time");
  }

  const data = await response.json();

  return (
    <div className="container mx-auto space-y-4">
      <h1 className="text-2xl font-bold">Traditional fetch caching</h1>

      <CacheModesTable />

      <h2 className="text-lg font-bold">Cached posts</h2>
      <p>Date: {data.date}</p>
      <p>Time: {data.time}</p>
      <p>Time zone: {data.timezone}</p>
    </div>
  );
}
