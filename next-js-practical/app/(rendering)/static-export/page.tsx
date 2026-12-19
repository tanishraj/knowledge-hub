const configExample = `import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  cacheComponents: false,
  partialPrefetching: false,
  images: { unoptimized: true },
};

export default nextConfig;`;

const limitations = [
  ["Request-time server logic", "No SSR, request cookies, or Server Actions. Use an external backend when needed."],
  ["Dynamic routes", "Generate every exported path with generateStaticParams()."],
  ["ISR", "Update build-time content by rebuilding and deploying again."],
  ["Redirects, rewrites, response headers, Proxy", "Configure equivalent behaviour on the static host where supported."],
  ["Images", "Use unoptimized images or a custom image service loader."],
  ["Route Handlers", "Build-time static GET output is possible; request-dependent handlers and mutations need a server."],
];

export default function StaticExportGuide() {
  return (
    <main className="container mx-auto space-y-6 px-4 py-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">Static export</h1>
        <p>
          Static export turns a Next.js application into HTML, CSS, and JavaScript
          files that a static web host can serve. The deployed site needs no
          Next.js server.
        </p>
      </header>

      <section className="space-y-2">
        <h2 className="text-xl font-bold">What it does</h2>
        <p>
          During the production build, Next.js renders pages and runs their
          Server Components. It writes the results and browser assets to out/.
          Client Components can still run in the browser for interactions.
        </p>
        <p>
          Example: a company website with Home, About, and Services pages. Build
          it once, publish the files, and rebuild when the company content changes.
        </p>
        <p>
          Static generation can apply to individual routes in a server-backed
          application. Static export requires the whole exported application to
          work without a Next.js server at request time.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold">How to set it up</h2>
        <ol className="list-decimal space-y-4 pl-6">
          <li className="space-y-2">
            <p>Prepare an application whose routes can be generated at build time.</p>
            <p>
              This learning project also has server-dependent examples, so it
              cannot be exported just by adding the output option. Those features
              must first be removed or adapted.
            </p>
          </li>
          <li className="space-y-2">
            <p>Configure next.config.ts for the static-compatible application:</p>
            <pre className="overflow-x-auto rounded border border-gray-300 p-4 text-sm">
              <code>{configExample}</code>
            </pre>
            <p>
              output enables export. trailingSlash writes nested index.html files.
              Disable Cache Components and Partial Prefetching if enabled.
              unoptimized bypasses the server image optimizer; a custom loader is
              another option.
            </p>
          </li>
          <li className="space-y-2">
            <p>Run the production build:</p>
            <pre className="overflow-x-auto rounded border border-gray-300 p-4 text-sm">
              <code>npm run build</code>
            </pre>
          </li>
          <li className="space-y-2">
            <p>Preview the generated files with a static server, for example:</p>
            <pre className="overflow-x-auto rounded border border-gray-300 p-4 text-sm">
              <code>python3 -m http.server 3001 --directory out</code>
            </pre>
            <p>
              Open http://localhost:3001. To deploy, upload the entire out/
              directory, including its assets, to your static host.
            </p>
          </li>
        </ol>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold">What the build produces</h2>
        <p>For Home and About pages with trailingSlash enabled:</p>
        <pre className="overflow-x-auto rounded border border-gray-300 p-4 text-sm">
          <code>{`out/
├── index.html
├── about/
│   └── index.html
└── _next/  (browser assets)

Additional navigation data and error pages are also generated.`}</code>
        </pre>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold">Features to account for</h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
            <caption className="sr-only">Static export limitations</caption>
            <thead>
              <tr>
                <th scope="col" className="border border-gray-300 p-3">Feature</th>
                <th scope="col" className="border border-gray-300 p-3">Static export behaviour</th>
              </tr>
            </thead>
            <tbody>
              {limitations.map(([feature, behaviour]) => (
                <tr key={feature}>
                  <th scope="row" className="border border-gray-300 p-3 align-top font-normal">
                    {feature}
                  </th>
                  <td className="border border-gray-300 p-3">{behaviour}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <a
          href="https://nextjs.org/docs/app/guides/static-exports"
          className="text-blue-500 underline"
        >
          Next.js static export reference
        </a>
      </section>
    </main>
  );
}
