import Link from "next/link";
import BlockedUsers from "./_components/blocked-users";

export default function MissingCorsHeaderExample() {
  return (
    <main className="container mx-auto space-y-4 px-4 py-6">
      <h1 className="text-2xl font-bold">CORS: missing allow-origin header</h1>
      <p>
        Open this page on http://localhost:3000. It calls the local API through
        127.0.0.1, which is a different origin. The API omits
        Access-Control-Allow-Origin, so the browser blocks JavaScript from
        reading its response. Check Console for the CORS error.
      </p>
      <BlockedUsers />
      <Link href="/cors-examples" className="text-blue-500 underline">
        Back to the CORS examples
      </Link>
    </main>
  );
}
