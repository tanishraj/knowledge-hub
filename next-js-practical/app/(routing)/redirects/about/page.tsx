import Link from "next/link";

export default function RedirectAboutPage() {
  return (
    <main className="container mx-auto space-y-3 px-4 py-6">
      <h1 className="text-2xl font-bold">About our company</h1>
      <p>This is the new About page at /redirects/about.</p>
      <p>
        Visiting /redirects/old-about redirects here with HTTP 308. The page has
        moved permanently.
      </p>
      <Link href="/redirects" className="text-blue-500 underline">
        Back to the redirects demo
      </Link>
    </main>
  );
}
