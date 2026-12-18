import HeaderOptionsTable from "../../_components/header-options-table";
import { permissionsOptions } from "../../_lib/header-options";
import { permissionsDirectives } from "../../_lib/permissions-directives";

const examples = [
  {
    title: "Video call page: allowed by policy",
    src: "/permissions-policy/allowed",
    policy: "camera=(self), microphone=(self)",
    description: "This page allows its own origin to use these features.",
  },
  {
    title: "Article page: blocked by policy",
    src: "/permissions-policy/blocked",
    policy: "camera=(), microphone=()",
    description: "This page disables both features, including for its own origin.",
  },
];

export default function PermissionsPolicyExample() {
  return (
    <main className="container mx-auto space-y-6 px-4 py-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">Permissions-Policy demo</h1>
        <p>
          A video call page may need a camera and microphone; an article page
          does not. This response header controls which browser features a page
          is allowed to use.
        </p>
        <p>
          The buttons check the browser&apos;s effective policy. They do not open
          your camera or microphone or request permission.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {examples.map(({ title, src, policy, description }) => (
          <section
            key={src}
            className="min-w-0 space-y-3 rounded border border-gray-300 p-4"
          >
            <h2 className="text-xl font-bold">{title}</h2>
            <pre className="overflow-x-auto">
              <code>{`Permissions-Policy: ${policy}`}</code>
            </pre>
            <p>{description}</p>
            <iframe
              title={title}
              src={src}
              className="h-64 w-full rounded border border-gray-300"
            />
          </section>
        ))}
      </div>

      <HeaderOptionsTable
        title="Allowlist and reporting options"
        rows={permissionsOptions}
        sourceUrl="https://www.w3.org/TR/permissions-policy/#structured-header-serialization"
      />
      <details className="space-y-3">
        <summary className="cursor-pointer font-bold">
          Feature directive reference ({permissionsDirectives.length} directives)
        </summary>
        <p>
          These are the directives listed in the linked reference, including
          experimental and browser-specific features. Support and default
          allowlists differ by feature; unsupported directives do not enable an API.
        </p>
        <HeaderOptionsTable
          title="Permissions-Policy directives"
          columns={["Directive", "Controls"]}
          rows={permissionsDirectives}
          sourceUrl="https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Permissions-Policy#directives"
        />
      </details>

      <section className="space-y-2">
        <h2 className="text-xl font-bold">Verify in DevTools</h2>
        <ol className="list-decimal space-y-2 pl-6">
          <li>Open Network and reload the demo.</li>
          <li>
            Select the allowed and blocked document requests, then compare their
            Permissions-Policy response headers.
          </li>
          <li>Click Check policy in both frames and compare the results.</li>
        </ol>
        <p>
          Allowed by policy does not grant device permission: a real application
          still needs the user&apos;s permission before accessing a device.
          A policy block cannot be overridden by user permission.
        </p>
        <p>
          Use Chrome or Edge for this policy inspection demo. Other browsers may
          not expose the inspection API.
        </p>
      </section>
    </main>
  );
}
