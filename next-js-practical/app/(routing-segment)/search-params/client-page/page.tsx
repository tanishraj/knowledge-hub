"use client";

import { useParams, useSearchParams } from "next/navigation";

type Props = {
  params: {
    id: string;
  };
  searchParams: {
    sort?: string;
    page?: string;
  };
};

export default function SearchParams() {
  const { id } = useParams();
  const searchParam = useSearchParams();
  const sort = searchParam.get("sort");
  const page = searchParam.get("page");

  console.log({ id });

  return (
    <div className="container mx-auto">
      <h1 className="text-2xl font-bold">Search Params</h1>
      <p>
        When you go on this URL:{" "}
        {`/search-params/client-page?sort="ascending"&page="10"`}
      </p>

      <ul>
        <li>Sort: {sort ?? "N/A"}</li>
        <li>Page: {page ?? "N/A"}</li>
      </ul>
    </div>
  );
}
