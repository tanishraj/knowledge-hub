import Link from "next/link";

export interface User {
  id: number;
  name: string;
  email: string;
}

export async function getUserById(id: string): Promise<User> {
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/users/${id}`,
    {
      cache: "force-cache",
    },
  );

  if (!response.ok) {
    throw new Error("Failed to fetch post");
  }

  return response.json();
}

export default async function UserPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await getUserById(id);

  return (
    <div className="flex flex-col gap-4 container mx-auto">
      <h1 className="text-2xl font-bold">
        Dynamic Route Segment - User Detail Page
      </h1>
      <div>
        <h2 className="text-lg font-bold">{`User ${id}`}</h2>
        <p className="border-b my-2 border-gray-200" />
        <div key={user.id} className="">
          <p className="font-bold">{user.name}</p>
          <p>{user.email}</p>
          <Link href={`/nested-dynamic-segment/users/${user.id}/posts`}>
            <button className="btn-primary">
              Show {user.name}&apos;s Posts
            </button>
          </Link>
          <p className="border-b mt-2 border-gray-200" />
        </div>
      </div>
    </div>
  );
}
