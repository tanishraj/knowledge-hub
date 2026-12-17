import Link from "next/link";

export default function CodeSplittingPage() {
  return (
    <main className="container mx-auto flex flex-col gap-4">
      <h1 className="text-2xl font-bold">Code Splitting</h1>
      <p>
        Compare eager imports, browser dynamic imports, and server dynamic imports.
      </p>

      <ul className="flex flex-col gap-4">
        <li>
          <Link
            className="text-blue-500 underline"
            href="/code-splitting/eager-import"
            prefetch={false}
          >
            Eager import: load the PDF library with the page
          </Link>
        </li>
        <li>
          <Link
            className="text-blue-500 underline"
            href="/code-splitting/dynamic-import"
            prefetch={false}
          >
            Dynamic import: load the PDF library on click
          </Link>
        </li>
        <li>
          <Link
            className="text-blue-500 underline"
            href="/code-splitting/server-component-import"
            prefetch={false}
          >
            Server dynamic import: select a report to render on the server
          </Link>
        </li>
        <li>
          <Link
            className="text-blue-500 underline"
            href="/code-splitting/next-dynamic"
            prefetch={false}
          >
            next/dynamic: load an invoice preview component on click
          </Link>
        </li>
      </ul>
    </main>
  );
}
