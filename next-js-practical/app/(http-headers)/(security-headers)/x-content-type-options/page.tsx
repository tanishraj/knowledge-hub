import ScriptExample from "./_components/script-example";
import HeaderOptionsTable from "../../_components/header-options-table";
import { contentTypeOptions } from "../../_lib/header-options";

export default function ContentTypeOptionsExample() {
  return (
    <main className="container mx-auto space-y-6 px-4 py-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">X-Content-Type-Options demo</h1>
        <p>
          Both endpoints return the same harmless JavaScript, intentionally
          labelled as <code>text/plain</code>. Only one response includes{" "}
          <code>X-Content-Type-Options: nosniff</code>.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        <ScriptExample
          title="Without nosniff"
          src="/x-content-type-options/scripts/without-nosniff"
          nosniff={false}
        />
        <ScriptExample
          title="With nosniff"
          src="/x-content-type-options/scripts/with-nosniff"
          nosniff
        />
      </div>

      <HeaderOptionsTable
        rows={contentTypeOptions}
        sourceUrl="https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/X-Content-Type-Options"
      />

      <section className="space-y-2">
        <h2 className="text-xl font-bold">What happens?</h2>
        <p>
          A classic same-origin script can execute without nosniff despite the
          plain-text content type. With nosniff, the browser refuses to execute
          it because text/plain is not a JavaScript MIME type.
        </p>
        <p>
          Real scripts should be served with a correct type such as{" "}
          <code>Content-Type: text/javascript</code> and keep nosniff enabled.
          The incorrect type is intentional in this demo.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold">Verify in DevTools</h2>
        <ol className="list-decimal space-y-2 pl-6">
          <li>Open Network and reload the page.</li>
          <li>
            Filter by nosniff and compare Content-Type and
            X-Content-Type-Options in the two script responses.
          </li>
          <li>
            Open Console. Expect one successful script message and an error
            refusing to execute the protected script because of its MIME type.
          </li>
        </ol>
        <p>
          Both endpoints can return HTTP 200. The browser decides whether the
          response is allowed to execute as a script.
        </p>
      </section>
    </main>
  );
}
