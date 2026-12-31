import Link from "next/link";
import JsonPlaceholderUsers from "./_components/jsonplaceholder-users";

export default function JsonPlaceholderCorsExample() {
  return (
    <main className="container mx-auto space-y-4 px-4 py-6">
      <h1 className="text-2xl font-bold">CORS: JSONPlaceholder permits the request</h1>
      <p>
        The browser fetches users from JSONPlaceholder. Its API sends a CORS
        response header that permits the requesting origin.
      </p>
      <JsonPlaceholderUsers />
      <Link href="/cors-examples" className="text-blue-500 underline">
        Back to the CORS examples
      </Link>
    </main>
  );
}
