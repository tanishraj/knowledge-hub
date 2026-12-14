type Props = {
  params: Promise<{
    id: string;
  }>;
  searchParams: Promise<{
    sort?: string;
    page?: string;
  }>;
};

export default async function SearchParams({ params, searchParams }: Props) {
  const { id } = await params;
  const { sort, page } = await searchParams;

  return (
    <div className="container mx-auto">
      <h1 className="text-2xl font-bold">
        Dynamic Route Page - Params + SearchParams
      </h1>
      <p>
        When you go on this URL: {`/search-params/1?sort="ascending"&page="10"`}
      </p>

      <div className="flex flex-col gap-2">
        <div className="bg-gray-100 p-2">
          <h3 className="font-bold">Params</h3>
          <ul>
            <li>id: {id ?? "N/A"}</li>
          </ul>
        </div>

        <div className="bg-gray-100 p-2">
          <h3 className="font-bold">Search Params</h3>
          <ul>
            <li>Sort: {sort ?? "N/A"}</li>
            <li>Page: {page ?? "N/A"}</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
