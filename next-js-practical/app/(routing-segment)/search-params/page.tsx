type Props = {
  params: Promise<{
    id: string;
  }>;
  searchParams: Promise<{
    sort?: string;
    page?: string;
  }>;
};

export default async function SearchParams({ searchParams }: Props) {
  const { sort, page } = await searchParams;

  return (
    <div className="container mx-auto">
      <h1 className="text-2xl font-bold">Search Params</h1>
      <p>
        When you go on this URL: {`/search-params?sort="ascending"&page="10"`}
      </p>

      <ul>
        <li>Sort: {sort ?? "N/A"}</li>
        <li>Page: {page ?? "N/A"}</li>
      </ul>
    </div>
  );
}
