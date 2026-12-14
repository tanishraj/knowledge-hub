import Link from "next/link";

interface User {
  id: number;
  name: string;
  email: string;
}

export default async function DynamicRoute() {
  const apiResponse = await fetch(
    "https://jsonplaceholder.typicode.com/users",
    {
      cache: "no-store",
    },
  );
  const users = await apiResponse.json();

  return (
    <div className="container mx-auto">
      <h1 className="text-2xl font-bold">Navigate using Link</h1>
      <p>Click on any user for dynamic routes</p>
      <div>
        <h2 className="text-lg font-bold">Users List</h2>
        <ul>
          {users.map((user: User) => (
            <Link
              className="underline text-blue-500"
              key={user.id}
              href={`/dynamic/${user.id}`}
            >
              <li>{user.name}</li>
            </Link>
          ))}
        </ul>
      </div>
    </div>
  );
}
