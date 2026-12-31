import Link from "next/link";
import HeaderOptionsTable from "../../(http-headers)/_components/header-options-table";
import BlockedUsers from "./missing-cors-header/_components/blocked-users";
import JsonPlaceholderUsers from "./jsonplaceholder/_components/jsonplaceholder-users";

const origins = [
  [
    "http://localhost:3000",
    "Same origin",
    "Protocol, hostname, and port all match.",
  ],
  ["https://localhost:3000", "Different origin", "The protocol changed."],
  [
    "http://127.0.0.1:3000",
    "Different origin",
    "The hostname changed, even though it can reach the same computer.",
  ],
  ["http://localhost:4000", "Different origin", "The port changed."],
];

export default function CORSExample() {
  return (
    <main className="container mx-auto space-y-6 px-4 py-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">CORS examples</h1>
        <p>
          Cross-Origin Resource Sharing (CORS) lets an API tell the browser
          which other origins may read its responses. For example, a frontend on
          localhost:3000 may call an API on another hostname or port.
        </p>
        <p>
          CORS permission comes from the API&apos;s response headers. The
          browser enforces it; adding an allow-origin header to frontend fetch
          options does not grant permission.
        </p>
      </header>

      <section className="space-y-2">
        <h2 className="text-xl font-bold">What is an origin?</h2>
        <p>
          An origin is the combination of protocol, hostname, and port. Changing
          a URL&apos;s path or query string does not change its origin. A
          cross-origin request needs permission to be readable; a different
          origin does not automatically mean the request will fail.
        </p>
      </section>
      <HeaderOptionsTable
        title="Compared with http://localhost:3000"
        columns={["Origin", "Comparison", "Reason"]}
        rows={origins}
        sourceUrl="https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Same-origin_policy"
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <section className="min-w-0 space-y-3 rounded border border-gray-300 p-4">
          <h2 className="text-xl font-bold">Positive: JSONPlaceholder</h2>
          <p>
            The API sends a matching CORS header, so the browser can read the
            users.
          </p>
          <JsonPlaceholderUsers />
          <Link
            href="/cors-examples/jsonplaceholder"
            className="block text-blue-500 underline"
          >
            Open the JSONPlaceholder example
          </Link>
        </section>
        <section className="min-w-0 space-y-3 rounded border border-gray-300 p-4">
          <h2 className="text-xl font-bold">Negative: missing CORS header</h2>
          <p>
            This local API returns users without Access-Control-Allow-Origin.
            The example calls it through a different hostname to make the
            request cross-origin.
          </p>
          <BlockedUsers />
          <Link
            href="/cors-examples/missing-cors-header"
            className="block text-blue-500 underline"
          >
            Open the missing CORS header example
          </Link>
        </section>
        <section className="min-w-0 space-y-3 rounded border border-gray-300 p-4">
          <h2 className="text-xl font-bold">
            Allowed: matching frontend origin
          </h2>
          <p>
            A separate local API explicitly allows http://localhost:3000. Its
            matching response header lets the browser read the users.
          </p>
          <pre className="overflow-x-auto text-sm">
            <code>Access-Control-Allow-Origin: http://localhost:3000</code>
          </pre>
          <Link
            href="/cors-examples/allowed-origin"
            className="block text-blue-500 underline"
          >
            Open the allowed-origin example
          </Link>
        </section>
      </div>

      <section className="space-y-2">
        <h2 className="text-xl font-bold">What happens in the browser?</h2>
        <ol className="list-decimal space-y-2 pl-6">
          <li>
            The browser sends the frontend&apos;s Origin with the cross-origin
            request.
          </li>
          <li>
            The API can include Access-Control-Allow-Origin to grant permission.
          </li>
          <li>
            If the value permits the caller, JavaScript can read the response. A
            missing or mismatched value makes fetch reject.
          </li>
        </ol>
        <p>
          A simple GET usually needs no preflight. Requests such as JSON POSTs
          trigger an automatic OPTIONS check first. See the{" "}
          <Link href="/cors" className="text-blue-500 underline">
            CORS and preflight demo
          </Link>
          .
        </p>
        <p>
          For credentialed cross-origin reads, use an explicit allowed origin
          and Access-Control-Allow-Credentials: true. Cookie restrictions still
          apply. CORS does not replace authentication or authorization.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold">Verify in DevTools</h2>
        <ol className="list-decimal space-y-2 pl-6">
          <li>Open http://localhost:3000/cors-examples.</li>
          <li>Open Console and Network, then refresh the page.</li>
          <li>
            Look for the CORS error about the missing
            Access-Control-Allow-Origin header.
          </li>
          <li>
            Open the allowed-origin example. Compare its Origin request header
            with the matching Access-Control-Allow-Origin response header.
          </li>
        </ol>
        <p>
          The API can return HTTP 200, but the browser rejects fetch and
          prevents JavaScript from reading the users. Calling the same API
          through a relative URL would be same-origin and would not test CORS.
        </p>
      </section>
    </main>
  );
}
