const examples = [
  {
    title: "Permanent move: About page",
    description: "The About page has a new address. Existing links should lead to the new page.",
    rule: {
      source: "/redirects/old-about",
      destination: "/redirects/about",
      permanent: true,
    },
  },
  {
    title: "Temporary move: promotion",
    description: "The promotion URL points to the summer sale for now. It may point somewhere else later.",
    rule: {
      source: "/redirects/promo",
      destination: "/redirects/summer-sale",
      permanent: false,
    },
  },
];

const options = [
  ["source", "Incoming path or pattern, such as /old-products/:id."],
  ["destination", "Target path or external URL. Can reuse matched parameters."],
  ["permanent", "true sends 308; false sends 307. Both preserve the request method."],
  ["statusCode", "Explicit redirect status instead of permanent. Do not use both."],
  ["has", "Require matching header, cookie, host, or query conditions."],
  ["missing", "Require header, cookie, host, or query conditions to be absent or not match."],
  ["basePath", "false disables automatic basePath handling for an external redirect."],
  ["locale", "false disables automatic Pages Router i18n handling. App Router locales use path patterns."],
];

export default function RedirectsExample() {
  return (
    <main className="container mx-auto space-y-6 px-4 py-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">next.config redirects demo</h1>
        <p>
          Click an old URL below. Next.js sends a redirect before looking for a
          page, and the browser changes its address to the destination.
          The rules are defined in next.config.ts.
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
            <p>Expected status: {rule.permanent ? "308 Permanent Redirect" : "307 Temporary Redirect"}.</p>
            <a href={rule.source} className="block text-blue-500 underline">
              Try {rule.source}
            </a>
            <p className="break-all text-sm">Destination: {rule.destination}</p>
          </section>
        ))}
      </div>

      <section className="space-y-3">
        <h2 className="text-xl font-bold">Redirect options</h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
            <caption className="sr-only">next.config redirect options</caption>
            <thead>
              <tr>
                <th scope="col" className="border border-gray-300 p-3">Option</th>
                <th scope="col" className="border border-gray-300 p-3">Behaviour</th>
              </tr>
            </thead>
            <tbody>
              {options.map(([option, behaviour]) => (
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
        <p>
          Query strings are preserved. Try{" "}
          <a href="/redirects/promo?from=demo" className="text-blue-500 underline">
            the promotion with ?from=demo
          </a>
          . The destination keeps that query string.
        </p>
        <p>
          See the{" "}
          <a
            href="https://nextjs.org/docs/app/api-reference/config/next-config-js/redirects"
            className="text-blue-500 underline"
          >
            Next.js redirects reference
          </a>
          {" "}for parameter matching and conditional rules.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold">Verify in DevTools</h2>
        <ol className="list-decimal space-y-2 pl-6">
          <li>Open Network and enable Preserve log.</li>
          <li>Click one of the old URLs and inspect its document request.</li>
          <li>Compare the 308 or 307 status and the Location response header.</li>
          <li>Confirm the destination loads and the address bar changes.</li>
        </ol>
        <p>
          The source URLs have no page files. A permanent redirect may be cached
          by the browser; enable Disable cache while testing it repeatedly.
        </p>
      </section>
    </main>
  );
}
