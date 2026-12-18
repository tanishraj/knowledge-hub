type CorsExampleProps = {
  allowOrigin: boolean;
};

export default function CorsExample({ allowOrigin }: CorsExampleProps) {
  const title = allowOrigin ? "With the header: allowed" : "Without the header: blocked";
  const endpoint = `/access-control-allow-origin/products/${allowOrigin ? "with-cors" : "without-cors"}`;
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
    <button type="button">Fetch product</button>
    <p role="status">No request yet.</p>
    <script>
      const button = document.querySelector("button");
      const status = document.querySelector('[role="status"]');

      button.addEventListener("click", async () => {
        button.disabled = true;
        status.textContent = "Loading...";

        try {
          const response = await fetch(${JSON.stringify(endpoint)}, {
            mode: "cors",
            credentials: "omit",
          });

          if (!response.ok) throw new Error("Request failed");

          const product = await response.json();
          status.textContent = "Response readable: " + product.name + " ($" + product.price + ").";
        } catch {
          status.textContent = "Browser could not read the response. Check Console for the reason.";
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
      <pre className="overflow-x-auto">
        <code>
          Access-Control-Allow-Origin: {allowOrigin ? "*" : "(not set)"}
        </code>
      </pre>
      <p>Expected: {allowOrigin ? "product is readable" : "reading is blocked"}.</p>
      <iframe
        title={title}
        sandbox="allow-scripts"
        srcDoc={document}
        className="h-44 w-full rounded border border-gray-300"
      />
    </section>
  );
}
