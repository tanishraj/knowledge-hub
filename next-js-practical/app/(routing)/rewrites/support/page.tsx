import Link from "next/link";

export default function RewriteSupportPage() {
  return (
    <main className="container mx-auto space-y-3 px-4 py-6">
      <h1 className="text-2xl font-bold">Customer support</h1>
      <p>We can help with orders, deliveries, and returns.</p>
      <p>
        This page is implemented at /rewrites/support. When you open
        /rewrites/contact-us, Next.js serves this content and keeps contact-us
        in the address bar.
      </p>
      <Link href="/rewrites" className="text-blue-500 underline">
        Back to the rewrites demo
      </Link>
    </main>
  );
}
