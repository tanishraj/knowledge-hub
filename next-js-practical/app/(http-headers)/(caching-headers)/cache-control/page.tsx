import CacheExample from "./_components/cache-example";

export default function CacheControlExample() {
  return (
    <main className="container mx-auto space-y-6 px-4 py-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">Cache-Control demo</h1>
        <p>
          Both endpoints generate a timestamp and a unique response ID. Their
          Cache-Control headers tell the browser whether it can reuse a response.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        <CacheExample
          title="Cache for 15 seconds"
          src="/cache-control/responses/cached"
          cacheControl="private, max-age=15"
          description="Click again within 15 seconds: the browser can reuse the same response. After it expires, click again to get a new one."
        />
        <CacheExample
          title="Do not store"
          src="/cache-control/responses/uncached"
          cacheControl="no-store"
          description="Every click sends a request to the server and returns a new timestamp and response ID."
        />
      </div>

      <section className="space-y-2">
        <h2 className="text-xl font-bold">Verify in DevTools</h2>
        <ol className="list-decimal space-y-2 pl-6">
          <li>Open Network and keep Disable cache unchecked.</li>
          <li>Filter by responses and click each button several times.</li>
          <li>
            Compare the Cache-Control response headers. Reused responses usually
            show memory cache or disk cache in the Size column.
          </li>
          <li>
            Wait 15 seconds and click the cached example again. Its response ID
            should change.
          </li>
        </ol>
        <p>
          This demonstrates browser HTTP caching. Shared caches such as CDNs
          cannot store the private response. No use cache directive is involved.
        </p>
      </section>
    </main>
  );
}
