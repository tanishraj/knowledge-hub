/**
 * searchParams - Props
 */

type Query = {
  name: string;
  role: string;
};

interface IPage2Props {
  searchParams: Promise<Query>;
}

export default async function Page2({ searchParams }: IPage2Props) {
  const params = await searchParams;
  return (
    <div>
      <h1>Page-2 (Profile Page) - SERVER COMPONENT</h1>

      <div>
        <p>Name: {params.name}</p>
        <p>Role: {params.role}</p>
      </div>
    </div>
  );
}
