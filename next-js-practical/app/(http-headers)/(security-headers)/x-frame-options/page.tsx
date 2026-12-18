import HeaderOptionsTable from "../../_components/header-options-table";
import { frameOptions } from "../../_lib/header-options";

export default function XFrameOptionsExample() {
  return (
    <main className="container mx-auto space-y-6 px-4 py-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">X-Frame-Options demo</h1>
        <p>
          Both iframes below request pages from this same website. The response
          header on each embedded page decides whether the browser can show it.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="space-y-3">
          <h2 className="text-xl font-bold">SAMEORIGIN: allowed here</h2>
          <p>
            The page allows embedding when the parent has the same origin:
            protocol, hostname, and port.
          </p>
          <iframe
            src="/x-frame-options/same-origin"
            title="Allowed same-origin page"
            className="h-64 w-full rounded border border-gray-300"
          />
          <a className="text-blue-500 underline" href="/x-frame-options/same-origin">
            Open the allowed page directly
          </a>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold">DENY: blocked here</h2>
          <p>
            The page blocks all iframe embedding, including from this same
            website. Expect a blank frame or a browser error below.
          </p>
          <iframe
            src="/x-frame-options/deny"
            title="Page blocked by X-Frame-Options DENY"
            className="h-64 w-full rounded border border-gray-300"
          />
          <a className="text-blue-500 underline" href="/x-frame-options/deny">
            Open the blocked page directly: this still works
          </a>
        </section>
      </div>

      <HeaderOptionsTable
        rows={frameOptions}
        sourceUrl="https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/X-Frame-Options"
      />

      <section className="space-y-2">
        <h2 className="text-xl font-bold">Verify in DevTools</h2>
        <ol className="list-decimal space-y-2 pl-6">
          <li>Open Network and reload this demo.</li>
          <li>
            Select the same-origin and deny document requests, then compare their
            X-Frame-Options response headers.
          </li>
          <li>
            Check Console for the browser&apos;s message refusing to display the
            DENY page in a frame.
          </li>
        </ol>
        <p>
          The DENY request can return HTTP 200: the server sends the page, but the
          browser refuses to display it inside the iframe. This helps prevent
          clickjacking.
        </p>
      </section>
    </main>
  );
}
