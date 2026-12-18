export default function SameOriginPage() {
  return (
    <main className="space-y-3 p-4">
      <h1 className="text-xl font-bold">This page allows same-origin framing</h1>
      <p><code>X-Frame-Options: SAMEORIGIN</code></p>
      <p>
        You can see this content inside the demo&apos;s iframe because both pages
        share the same origin.
      </p>
    </main>
  );
}
