import Link from "next/link";
import HeaderOptionsTable from "../../_components/header-options-table";
import CorsPreflightExample from "./_components/cors-preflight-example";

const headers = [
  ["Access-Control-Allow-Origin", "* or one exact origin", "Permits browser reads. Wildcard is for requests without credentials; null represents opaque origins and should be avoided."],
  ["Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS", "Lists allowed methods for preflight. Use only the methods the API supports."],
  ["Access-Control-Allow-Headers", "Content-Type, Authorization, or custom names", "Lists allowed request headers. Authorization must be named explicitly."],
  ["Access-Control-Allow-Credentials", "true; otherwise omit", "Permits credentialed browser reads. Requires an explicit allowed origin, not *."],
  ["Access-Control-Expose-Headers", "Response header names", "Makes additional response headers readable by JavaScript."],
  ["Access-Control-Max-Age", "Number of seconds", "Controls preflight cache lifetime. This demo uses 0 to make repeated checks visible."],
  ["Origin", "Browser's origin", "Request header identifying the caller; null for these sandboxed frames."],
  ["Access-Control-Request-Method", "POST in this demo", "Browser-generated preflight request header."],
  ["Access-Control-Request-Headers", "content-type in this demo", "Browser-generated preflight request header."],
];

export default function CorsDemo() {
  return (
    <main className="container mx-auto space-y-6 px-4 py-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">CORS and preflight demo</h1>
        <p>
          A shop frontend calls a cart API on another origin. CORS lets the API
          tell the browser which cross-origin requests and response reads it permits.
          An origin includes the scheme, hostname, and port.
        </p>
        <p>
          Here, sandboxed frames provide separate opaque origins on one server.
          Each button sends a sample JSON cart request; nothing is saved.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <CorsPreflightExample allowed />
        <CorsPreflightExample allowed={false} />
      </div>

      <section className="space-y-2">
        <h2 className="text-xl font-bold">What happens?</h2>
        <ol className="list-decimal space-y-2 pl-6">
          <li>Content-Type: application/json makes this cross-origin POST require preflight.</li>
          <li>The browser automatically sends OPTIONS to check the origin, method, and headers.</li>
          <li>If approved, it sends POST. The POST response must also permit the cross-origin read.</li>
        </ol>
        <p>
          A simple cross-origin GET usually needs no preflight. Try the existing{" "}
          <Link href="/access-control-allow-origin" className="text-blue-500 underline">
            allowed and blocked GET demo
          </Link>
          {" "}to compare. For that request, the server can respond even when the
          browser blocks JavaScript from reading the result.
        </p>
      </section>

      <HeaderOptionsTable
        title="CORS headers"
        columns={["Header", "Example values", "Purpose"]}
        rows={headers}
        sourceUrl="https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS"
      />
      <p>
        Wildcards for Allow-Methods, Allow-Headers, and Expose-Headers apply to
        requests without credentials. Credentialed requests need explicit values.
        When choosing an allowed origin dynamically, validate it against an
        allowlist and send Vary: Origin if the response differs by origin.
      </p>

      <section className="space-y-2">
        <h2 className="text-xl font-bold">Verify in DevTools</h2>
        <ol className="list-decimal space-y-2 pl-6">
          <li>Open Network, filter by cart, and enable the Method column.</li>
          <li>Click Add sample item in the allowed frame: expect OPTIONS 204, then POST 200.</li>
          <li>Click it in the blocked frame: expect OPTIONS and a CORS error, with no POST sent.</li>
          <li>Inspect the preflight request headers and compare the two response header sets.</li>
        </ol>
        <p>
          Both OPTIONS responses return 204. The browser also checks their CORS
          headers before proceeding. CORS is enforced by browsers and does not
          replace authentication or authorization.
        </p>
      </section>
    </main>
  );
}
