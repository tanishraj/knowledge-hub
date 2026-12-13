interface User {
  id: number;
  name: string;
  email: string;
}

export default async function SSR() {
  const apiResponse = await fetch(
    "https://jsonplaceholder.typicode.com/users",
    {
      cache: "no-store",
    },
  );
  const users = await apiResponse.json();

  return (
    <div className="container mx-auto">
      <h1 className="text-2xl font-bold">SSR Page</h1>
      <div>
        <h2 className="text-lg font-bold">Users List</h2>
        <ul>
          {users.map((user: User) => (
            <li key={user.id}>{user.name}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
