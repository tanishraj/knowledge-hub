import { requirePermission } from "@/lib/auth";
import { USERS } from "@/lib/users";

export default async function AdminPage() {
  await requirePermission("users:manage");
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Admin: all users</h1>
      <ul>
        {USERS.map((u) => (
          <li key={u.id}>
            {u.name}: {u.role}
          </li>
        ))}
      </ul>
    </main>
  );
}
