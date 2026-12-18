import CorsExample from "./_components/cors-example";
import HeaderOptionsTable from "../../_components/header-options-table";
import { corsOptions } from "../../_lib/header-options";

export default function AccessControlAllowOriginExample() {
  return (
    <main className="container mx-auto space-y-6 px-4 py-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">Access-Control-Allow-Origin demo</h1>
        <p>
          Imagine a shop frontend fetching products from an API on another
          origin. The API must allow that origin before the browser lets the
          frontend read its response.
        </p>
        <p>
          These sandboxed frames have an isolated origin, so their requests are
          cross-origin even though this demo uses one server.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <CorsExample allowOrigin={false} />
        <CorsExample allowOrigin />
      </div>

      <HeaderOptionsTable
        rows={corsOptions}
        sourceUrl="https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Access-Control-Allow-Origin"
      />
      <p>
        Send one origin or *: comma-separated origin lists and wildcard subdomains
        are not supported here. When selecting an origin from a server allowlist,
        validate it and include Vary: Origin if the response varies by origin.
      </p>

      <section className="space-y-2">
        <h2 className="text-xl font-bold">What happens?</h2>
        <p>
          Both APIs return the same product. Without the header, the browser
          blocks JavaScript from reading it. With the wildcard (*), any origin
          can read this public response when the request omits credentials.
        </p>
        <p>
          To allow only a particular frontend, an API can instead send a specific
          origin, such as Access-Control-Allow-Origin: https://shop.example.com.
          An origin includes the protocol, hostname, and port.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold">Verify in DevTools</h2>
        <ol className="list-decimal space-y-2 pl-6">
          <li>Open Network, filter by products, and click both buttons.</li>
          <li>
            Compare the Access-Control-Allow-Origin response headers. The request
            Origin is null because the sandbox gives each frame an opaque origin.
          </li>
          <li>
            Check Console for the missing-header CORS error. The request can
            reach the server and return HTTP 200 while JavaScript cannot read it.
          </li>
        </ol>
        <p>
          CORS is enforced by browsers. It does not replace authentication or
          prevent tools such as curl from calling the API.
        </p>
      </section>
    </main>
  );
}
