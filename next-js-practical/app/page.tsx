import Link from "next/link";

type FeatureSection = {
  title: string;
  api?: boolean;
  links: { label: string; href: string }[];
};

const sections: FeatureSection[] = [
  {
    title: "HTTP headers",
    links: [
      { label: "X-Frame-Options: allowed and blocked iframes", href: "/x-frame-options" },
      { label: "X-Content-Type-Options: nosniff script demo", href: "/x-content-type-options" },
      { label: "Cache-Control: cached and uncached responses", href: "/cache-control" },
      { label: "Access-Control-Allow-Origin: allowed and blocked API reads", href: "/access-control-allow-origin" },
      { label: "CORS: JSON POST requests and preflight", href: "/cors" },
      { label: "CORS: JSONPlaceholder, missing header, and allowed origin", href: "/cors-examples" },
      { label: "Permissions-Policy: camera and microphone controls", href: "/permissions-policy" },
      { label: "Referrer-Policy: inspect the referrer sent to an API", href: "/referrer-policy" },
    ],
  },
  {
    title: "Routing",
    links: [
      { label: "next.config redirects: permanent and temporary", href: "/redirects" },
      { label: "next.config rewrites: page and API aliases", href: "/rewrites" },
      { label: "Static route", href: "/static" },
      { label: "Nested route", href: "/nested" },
      { label: "Nested settings", href: "/nested/settings" },
      { label: "Dynamic route list", href: "/dynamic" },
      { label: "Dynamic route detail", href: "/dynamic/1" },
    ],
  },
  {
    title: "Routing conventions and layouts",
    links: [
      { label: "Route groups, private folders, and slots", href: "/routing-conventions" },
      { label: "Login layout with featured content", href: "/routing-conventions/login-page" },
    ],
  },
  {
    title: "Intercepting routes",
    links: [
      { label: "Interception conventions", href: "/intercepting-routes" },
      { label: "Gallery: open a photo in a modal", href: "/gallery" },
      { label: "Standalone photo page", href: "/gallery/photo/1" },
    ],
  },
  {
    title: "Route segments",
    links: [
      { label: "Dynamic segment: posts", href: "/dynamic-segment/posts" },
      { label: "Dynamic segment: post detail", href: "/dynamic-segment/posts/1" },
      { label: "Nested dynamic segment: users", href: "/nested-dynamic-segment/users" },
      { label: "Nested dynamic segment: user detail", href: "/nested-dynamic-segment/users/1" },
      { label: "Nested dynamic segment: user posts", href: "/nested-dynamic-segment/users/1/posts" },
      { label: "Catch-all segment", href: "/catch-all-segment/docs/routing" },
      { label: "Catch-all segment: nested path", href: "/catch-all-segment/docs/routing/segments" },
      { label: "Optional catch-all: docs home", href: "/optional-catch-all-segment/docs" },
      { label: "Optional catch-all: nested path", href: "/optional-catch-all-segment/docs/routing/segments" },
    ],
  },
  {
    title: "Search parameters",
    links: [
      { label: "Server search parameters", href: "/search-params?sort=ascending&page=10" },
      { label: "Dynamic route with search parameters", href: "/search-params/1?sort=ascending&page=10" },
      { label: "Client search parameters", href: "/search-params/client-page?sort=ascending&page=10" },
    ],
  },
  {
    title: "Passing data between pages",
    links: [
      { label: "Start from page 1", href: "/page-1" },
      { label: "Read data in a Server Component", href: "/page-2?name=Alex&role=Admin" },
      { label: "Read data in a Client Component", href: "/client-page?name=Alex&role=Admin" },
    ],
  },
  {
    title: "Rendering",
    links: [
      { label: "Server and Client Components: simple counter", href: "/server-client-components" },
      { label: "Static export: what it does and how to set it up", href: "/static-export" },
      { label: "Client-side rendering (CSR)", href: "/csr" },
      { label: "Server-side rendering (SSR)", href: "/ssr" },
      { label: "Static generation (SSG)", href: "/ssg" },
      { label: "Static generation: post detail", href: "/ssg/1" },
      { label: "Incremental static regeneration (ISR)", href: "/isr" },
      { label: "ISR: post detail and revalidation", href: "/isr/1" },
    ],
  },
  {
    title: "Navigation",
    links: [
      { label: "Navigate using Link", href: "/link" },
      { label: "Navigate using useRouter", href: "/use-router" },
    ],
  },
  {
    title: "Todo app and parallel routes",
    links: [
      { label: "Todos, task list, and recent activity", href: "/todos" },
    ],
  },
  {
    title: "Debouncing and throttling",
    links: [
      { label: "Debounced API search", href: "/debouncing" },
      { label: "Throttled scroll progress", href: "/throttling" },
    ],
  },
  {
    title: "API route handlers",
    api: true,
    links: [
      { label: "Users API", href: "/api/users" },
      { label: "Todos API", href: "/api/todos" },
      { label: "Activity API", href: "/api/activity" },
    ],
  },
];

export default function Home() {
  return (
    <main className="container mx-auto flex flex-1 flex-col gap-6 px-4 py-6">
      <header>
        <h1 className="text-2xl font-bold">Next.js Practical Example</h1>
        <p className="mt-2">Choose a feature to explore its working example.</p>
      </header>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {sections.map((section) => (
          <section
            key={section.title}
            className="rounded-lg border border-gray-200 bg-gray-50 p-5 text-slate-900"
          >
            <h2 className="mb-4 text-lg font-bold">{section.title}</h2>
            <ul className="flex flex-col gap-4">
              {section.links.map(({ label, href }) => (
                <li key={href}>
                  {section.api ? (
                    <a className="text-blue-700 underline" href={href}>
                      {label}
                    </a>
                  ) : (
                    <Link className="text-blue-700 underline" href={href}>
                      {label}
                    </Link>
                  )}
                  <code className="mt-1 block break-all text-xs text-slate-600">
                    {href}
                  </code>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
