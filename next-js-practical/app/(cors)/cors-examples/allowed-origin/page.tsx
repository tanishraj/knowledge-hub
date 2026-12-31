import Link from "next/link";
import AllowedUsers from "./_components/allowed-users";

export default function AllowedCorsExample() {
  return (
    <main className="container mx-auto space-y-6 px-4 py-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">CORS: allowing the frontend origin</h1>
        <p>
          Open this page at http://localhost:3000/cors-examples/allowed-origin. It fetches
          a local API through 127.0.0.1, so the request is cross-origin.
        </p>
      </header>

      <section className="space-y-3 rounded border border-gray-300 p-4">
        <h2 className="text-xl font-bold">Permission comes from the API</h2>
        <p className="break-all">
          Frontend origin: <code>http://localhost:3000</code>
        </p>
        <p className="break-all">
          API URL: <code>http://127.0.0.1:3000/cors-examples/allowed-origin/api/users</code>
        </p>
        <p>The API route returns this response header:</p>
        <pre className="overflow-x-auto text-sm">
          <code>Access-Control-Allow-Origin: http://localhost:3000</code>
        </pre>
        <p>
          That value matches the browser&apos;s Origin request header, allowing
          JavaScript to read the users. The frontend adds no CORS permission header.
        </p>
      </section>

      <section className="space-y-3 rounded border border-gray-300 p-4">
        <h2 className="text-xl font-bold">Users from the allowed API</h2>
        <AllowedUsers />
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold">Verify in DevTools</h2>
        <ol className="list-decimal space-y-2 pl-6">
          <li>Open Network, filter by allowed-origin/api/users, and refresh.</li>
          <li>Confirm the GET returns 200 and its request Origin is http://localhost:3000.</li>
          <li>Check the matching Access-Control-Allow-Origin response header.</li>
        </ol>
        <p>
          This is a simple GET without credentials, so it needs no preflight or
          Access-Control-Allow-Credentials header.
        </p>
      </section>

      <Link href="/cors-examples" className="text-blue-500 underline">
        Back to the positive and negative cases
      </Link>
    </main>
  );
}
