import Link from "next/link";

const examples = [
  {
    title: "A friendly page URL",
    description: "Visitors use contact-us, while the application serves the support page.",
    rule: {
      source: "/rewrites/contact-us",
      destination: "/rewrites/support",
    },
  },
  {
    title: "A public API alias",
    description: "Clients use api/products, while the application handles the request in internal-api/products.",
    rule: {
      source: "/rewrites/api/products",
      destination: "/rewrites/internal-api/products",
    },
  },
];

const options = [
  ["source", "Public path or pattern, such as /products/:id."],
  ["destination", "Internal path or external URL. Can reuse matched parameters."],
  ["has", "Require matching header, cookie, host, or query conditions."],
  ["missing", "Require header, cookie, host, or query conditions to be absent or not match."],
  ["basePath", "false disables automatic basePath handling for an external rewrite."],
  ["locale", "false disables automatic Pages Router i18n handling. App Router locales use path patterns."],
];

const orderOptions = [
  ["Array (used here)", "Checked after static files and non-dynamic pages, before dynamic routes."],
  ["beforeFiles", "Checked before filesystem routes, after headers, redirects, and Proxy."],
  ["afterFiles", "Checked after static files and non-dynamic pages, before dynamic routes."],
  ["fallback", "Checked after filesystem and dynamic routes, before a 404."],
];

function OptionsTable({ title, rows }: { title: string; rows: string[][] }) {
  return (
    <section className="space-y-3">
      <h2 className="text-xl font-bold">{title}</h2>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
          <caption className="sr-only">{title}</caption>
          <thead>
            <tr>
              <th scope="col" className="border border-gray-300 p-3">Option</th>
              <th scope="col" className="border border-gray-300 p-3">Behaviour</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([option, behaviour]) => (
              <tr key={option}>
                <th scope="row" className="border border-gray-300 p-3 align-top font-normal">
                  <code>{option}</code>
                </th>
                <td className="border border-gray-300 p-3">{behaviour}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function RewritesExample() {
  return (
    <main className="container mx-auto space-y-6 px-4 py-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">next.config rewrites demo</h1>
        <p>
          A rewrite serves content from another route while keeping the requested
          URL in the address bar. These rules are defined in next.config.ts.
        </p>
        <p>
          Both examples return HTTP 200. Compare this with the{" "}
          <Link href="/redirects" className="text-blue-500 underline">redirects demo</Link>,
          which sends a 307 or 308 and changes the browser URL.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {examples.map(({ title, description, rule }) => (
          <section
            key={rule.source}
            className="min-w-0 space-y-3 rounded border border-gray-300 p-4"
          >
            <h2 className="text-xl font-bold">{title}</h2>
            <p>{description}</p>
            <pre className="overflow-x-auto text-sm">
              <code>{JSON.stringify(rule, null, 2)}</code>
            </pre>
            <a href={rule.source} className="block text-blue-500 underline">
              Try {rule.source}
            </a>
            <a href={rule.destination} className="block text-blue-500 underline">
              Open the destination directly
            </a>
            <p className="break-all text-sm">The address bar keeps: {rule.source}</p>
          </section>
        ))}
      </div>

      <OptionsTable title="Rewrite options" rows={options} />
      <p>
        Rewrites have no permanent or statusCode option. Try{" "}
        <a href="/rewrites/api/products?category=lighting" className="text-blue-500 underline">
          the API alias with ?category=lighting
        </a>
        . The destination echoes the received query in its JSON response.
      </p>
      <details className="space-y-3">
        <summary className="cursor-pointer font-bold">Advanced: rewrite order</summary>
        <p>
          Instead of an array, rewrites() can return an object containing
          beforeFiles, afterFiles, and fallback arrays.
        </p>
        <OptionsTable title="When rewrites run" rows={orderOptions} />
      </details>

      <section className="space-y-2">
        <h2 className="text-xl font-bold">Verify in DevTools</h2>
        <ol className="list-decimal space-y-2 pl-6">
          <li>Open Network and click a Try link.</li>
          <li>Confirm the source document request returns 200, without a 3xx redirect.</li>
          <li>Check that the address bar still shows the source URL.</li>
          <li>Open the destination directly and compare the content.</li>
        </ol>
        <p>
          The source URLs have no page or route files. The destination is still
          directly accessible: rewriting a URL is not access control.
        </p>
        <a
          href="https://nextjs.org/docs/app/api-reference/config/next-config-js/rewrites"
          className="text-blue-500 underline"
        >
          Next.js rewrites reference
        </a>
      </section>
    </main>
  );
}
