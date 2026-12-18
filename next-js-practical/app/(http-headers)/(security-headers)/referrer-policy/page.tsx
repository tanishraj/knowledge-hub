import HeaderOptionsTable from "../../_components/header-options-table";
import { referrerOptions } from "../../_lib/header-options";

const policies = ["no-referrer", "origin", "strict-origin-when-cross-origin"];

export default function ReferrerPolicyExample() {
  return (
    <main className="container mx-auto space-y-6 px-4 py-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">Referrer-Policy demo</h1>
        <p>
          Imagine a product page calling an analytics API. Should the API learn
          the page URL, just the website&apos;s origin, or nothing about the source?
        </p>
        <p>
          Each frame has a different response policy and calls the same-origin
          inspection API. The result shows the actual Referer request header
          received by the server.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {policies.map((policy) => (
          <section
            key={policy}
            className="min-w-0 space-y-3 rounded border border-gray-300 p-4"
          >
            <h2 className="break-words text-xl font-bold">{policy}</h2>
            <pre className="overflow-x-auto">
              <code>Referrer-Policy: {policy}</code>
            </pre>
            <iframe
              title={policy}
              src={`/referrer-policy/${policy}?campaign=spring`}
              className="h-80 w-full rounded border border-gray-300"
            />
          </section>
        ))}
      </div>

      <HeaderOptionsTable
        title="All eight Referrer-Policy values"
        columns={["Policy", "Same-origin", "Cross-origin (no downgrade)", "HTTPS → HTTP"]}
        rows={referrerOptions}
        sourceUrl="https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Referrer-Policy"
      />
      <p>
        Full URL means origin, path, and query; fragments and credentials are
        excluded. The default when the header is omitted or invalid is
        strict-origin-when-cross-origin. A comma-separated fallback list uses the
        last policy the browser understands. Browser privacy settings can further
        reduce the information sent.
      </p>

      <section className="space-y-2">
        <h2 className="text-xl font-bold">Verify in DevTools</h2>
        <ol className="list-decimal space-y-2 pl-6">
          <li>Open Network and reload the page.</li>
          <li>Inspect each frame document&apos;s Referrer-Policy response header.</li>
          <li>Filter by inspect and click Send request in each frame.</li>
          <li>
            Compare the Referer request headers: absent, origin only, and the
            source URL including campaign=spring.
          </li>
        </ol>
        <p>
          The default policy sends the full URL to a same-origin API, but only the
          origin to another origin without a security downgrade. The request
          header is spelled Referer; the policy header is spelled Referrer-Policy.
        </p>
      </section>
    </main>
  );
}
