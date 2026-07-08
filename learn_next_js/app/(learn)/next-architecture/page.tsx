export default function NextArchitecturePage() {
  return (
    <div className="flex flex-col flex-1">
      <h1 className="text-3xl font-bold">Next.js Architecture</h1>
      <p className="mt-4 text-lg">
        Next.js is a powerful framework for building React applications. It
        provides a robust architecture that includes features like server-side
        rendering, static site generation, and API routes. Understanding the
        architecture of Next.js is crucial for building efficient and scalable
        applications.
      </p>
      <p className="mt-4 text-lg">
        The core concepts of Next.js architecture include:
      </p>
      <ul className="mt-2 list-disc list-inside">
        <li>Pages and Routing</li>
        <li>Data Fetching Methods</li>
        <li>API Routes</li>
        <li>Static Site Generation (SSG)</li>
        <li>Server-Side Rendering (SSR)</li>
        <li>Client-Side Rendering (CSR)</li>
        <li>Incremental Static Regeneration (ISR)</li>
      </ul>
      <p className="mt-4 text-lg">
        By leveraging these features, developers can create high-performance web
        applications that are optimized for both speed and user experience.
      </p>
    </div>
  );
}
