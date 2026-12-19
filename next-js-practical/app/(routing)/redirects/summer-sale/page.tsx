import Link from "next/link";

export default function RedirectSummerSalePage() {
  return (
    <main className="container mx-auto space-y-3 px-4 py-6">
      <h1 className="text-2xl font-bold">Summer sale</h1>
      <p>This is the current promotion at /redirects/summer-sale.</p>
      <p>
        Visiting /redirects/promo redirects here with HTTP 307. The promotion URL
        can point to a different campaign later.
      </p>
      <Link href="/redirects" className="text-blue-500 underline">
        Back to the redirects demo
      </Link>
    </main>
  );
}
