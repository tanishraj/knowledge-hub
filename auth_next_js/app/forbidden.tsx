import Link from "next/link";

export default function Forbidden() {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center gap-5 text-center">
      <div>
        <h2>403 - Forbidden</h2>
        <p>You do not have permission to access this resource.</p>
      </div>
      <Link href="/" className="rounded bg-blue-600 p-2 text-white text-center">
        Return Home
      </Link>
    </div>
  );
}
