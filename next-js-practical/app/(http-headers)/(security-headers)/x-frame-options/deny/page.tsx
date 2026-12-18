export default function DenyFramingPage() {
  return (
    <main className="space-y-3 p-4">
      <h1 className="text-xl font-bold">This page blocks iframe embedding</h1>
      <p><code>X-Frame-Options: DENY</code></p>
      <p>
        Opening this URL directly works. Embedding it in an iframe is blocked,
        even when the parent page is on this same website.
      </p>
    </main>
  );
}
