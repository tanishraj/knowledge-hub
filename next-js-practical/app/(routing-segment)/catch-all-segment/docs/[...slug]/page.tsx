interface DocsPageProps {
  params: Promise<{
    slug: string[];
  }>;
}

export default async function DocsPage({ params }: DocsPageProps) {
  const { slug } = await params;

  return (
    <div className="flex flex-col flex-1">
      <div className="container mx-auto">
        <h1 className="text-2xl font-bold">Documentation</h1>
        <p>Current Path Segments: {slug.join(" > ")}</p>

        {/* Example: Handling specific nesting depths */}
        {slug.length === 1 && <p>Viewing Category: {slug[0]}</p>}
        {slug.length === 2 && (
          <p>
            Viewing Topic: <strong>{slug[1]}</strong> inside{" "}
            <strong>{slug[0]}</strong>
          </p>
        )}
      </div>
    </div>
  );
}
