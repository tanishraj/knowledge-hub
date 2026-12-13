import Link from "next/link";

type User = {
  id: number;
  name: string;
};

export async function getUsers() {
  "use cache";
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  return await response.json();
}

export default async function NestedDynamicSegment() {
  const users = await getUsers();

  return (
    <div className="flex flex-col gap-4 container mx-auto">
      <h1 className="text-2xl font-bold">Static Page - Users</h1>
      <div>
        <h2 className="text-lg font-bold">Users List</h2>
        <p className="border-b my-2 border-gray-200" />
        <ul className="flex flex-col gap-2">
          {users.map((user: User) => (
            <li key={user.id}>
              <Link
                href={`/nested-dynamic-segment/users/${user.id}`}
                className="text-blue-500 underline"
              >
                {user.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
