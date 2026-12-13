interface OptionalDocsProps {
  params: Promise<{
    slug?: string[]; // Optional, will be undefined on /docs
  }>;
}

export default async function OptionalDocsPage({ params }: OptionalDocsProps) {
  const { slug } = await params;

  if (!slug) {
    return <h1>Welcome to the Docs Home Page (/docs)</h1>;
  }

  return <h1>Viewing: {slug?.join(" / ")}</h1>;
}
