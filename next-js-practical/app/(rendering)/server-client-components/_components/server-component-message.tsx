export default function ServerComponentMessage() {
  return (
    <section className="space-y-2">
      <h2 className="text-xl font-bold">Server Component</h2>
      <ul className="list-disc space-y-1 pl-6">
        <li>Pages and layouts are Server Components by default.</li>
        <li>They run on the server. Use them for content and fetching data.</li>
        <li>
          Their component code stays on the server; the browser receives the
          result.
        </li>
        <li>They cannot use useState or handle button clicks.</li>
      </ul>
    </section>
  );
}
