const cacheModes = [
  {
    mode: "default",
    behaviour:
      "Use fresh cached data. Validate stale data with the server, or fetch it if missing.",
  },
  {
    mode: "force-cache",
    behaviour:
      "Use cached data even if stale. If missing, fetch it and update the cache.",
  },
  {
    mode: "no-store",
    behaviour: "Skip reading the cache and do not store the response.",
  },
  {
    mode: "reload",
    behaviour:
      "Skip reading the cache, fetch from the network, and update the cache.",
  },
  {
    mode: "no-cache",
    behaviour:
      "Validate cached data with the server before reusing it, even if fresh. Fetch if missing.",
  },
  {
    mode: "only-if-cached",
    behaviour:
      "Use cached data only; a cache miss produces a 504 or fetch error. Requires mode: same-origin.",
  },
];

export default function CacheModesTable() {
  return (
    <section className="space-y-4">
      <p>
        The table describes the browser&apos;s HTTP cache. This page fetches on
        the Next.js server, where force-cache, no-store, and next.revalidate
        control server caching.
      </p>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <caption className="mb-2 text-left font-semibold">
            Browser fetch cache modes
          </caption>
          <thead>
            <tr className="border-b border-gray-300">
              <th scope="col" className="px-4 py-2">
                Mode
              </th>
              <th scope="col" className="px-4 py-2">
                Behaviour
              </th>
            </tr>
          </thead>
          <tbody>
            {cacheModes.map(({ mode, behaviour }) => (
              <tr key={mode} className="border-b border-gray-200">
                <th scope="row" className="px-4 py-2 font-normal">
                  <code>{mode}</code>
                </th>
                <td className="px-4 py-2">{behaviour}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
