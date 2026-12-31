export default function CorsPreflightExample({
  allowed,
}: {
  allowed: boolean;
}) {
  const title =
    allowed ? "With CORS: preflight passes" : "Without CORS: preflight blocks";
  const endpoint = `/cors/cart/${allowed ? "allowed" : "blocked"}`;
  const document = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${title}</title>
    <style>
      :root { color-scheme: light dark; font-family: system-ui, sans-serif; color: light-dark(#111827, #ededed); background: light-dark(#ffffff, #0a0a0a); }
      body { margin: 16px; }
      button { background: #2563eb; border: 0; border-radius: 4px; padding: 8px 16px; color: white; font: inherit; cursor: pointer; }
      button:disabled { opacity: .5; }
      p { overflow-wrap: anywhere; }
    </style>
  </head>
  <body>
    <button type="button">Add sample item</button>
    <p role="status">No request yet.</p>
    <script>
      const button = document.querySelector("button");
      const status = document.querySelector('[role="status"]');

      button.addEventListener("click", async () => {
        button.disabled = true;
        status.textContent = "Sending...";

        try {
          const response = await fetch(${JSON.stringify(endpoint)}, {
            method: "POST",
            mode: "cors",
            credentials: "omit",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ productId: 1, quantity: 1 }),
          });

          if (!response.ok) throw new Error("Request failed");

          const data = await response.json();
          status.textContent = "Server response: " + data.message;
        } catch {
          status.textContent = "Request blocked or failed. Check Console for the reason.";
        } finally {
          button.disabled = false;
        }
      });
    </script>
  </body>
</html>`;

  return (
    <section className="min-w-0 space-y-3 rounded border border-gray-300 p-4">
      <h2 className="text-xl font-bold">{title}</h2>
      <pre className="overflow-x-auto text-sm">
        <code>
          {allowed ?
            "Access-Control-Allow-Origin: *\nAccess-Control-Allow-Methods: POST\nAccess-Control-Allow-Headers: Content-Type"
          : "CORS response headers: (not set)"}
        </code>
      </pre>
      <p>
        {allowed ?
          "Expected: OPTIONS → POST → readable response."
        : "Expected: OPTIONS → browser stops the POST."}
      </p>
      <iframe
        title={title}
        sandbox="allow-scripts"
        srcDoc={document}
        className="h-48 w-full rounded border border-gray-300"
      />
    </section>
  );
}
