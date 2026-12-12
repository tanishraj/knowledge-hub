import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen items-center justify-center">
      <h1>Home Page</h1>
      <Link href="/login" className="rounded bg-blue-600 px-4 py-2 text-white">
        Go to login
      </Link>
    </main>
  );
}
