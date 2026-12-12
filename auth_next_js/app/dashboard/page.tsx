import Link from "next/link";
import { logout } from "../login/actions";
import { requirePermission } from "@/lib/auth";
import { hasPermission } from "@/lib/permissions";

export default async function DashboardPage() {
  const user = await requirePermission("dashboard:view");

  return (
    <main className="space-y-4 p-8">
      <h1 className="text-2xl font-bold">Hi {user.name}</h1>
      <nav className="flex gap-4 text-blue-600">
        {hasPermission(user.role, "reports:view") && (
          <Link href="/reports">Reports</Link>
        )}
        {hasPermission(user.role, "users:manage") && (
          <Link href="/admin">Admin</Link>
        )}
      </nav>
      <form action={logout}>
        <button className="rounded border px-3 py-1">Log out</button>
      </form>
    </main>
  );
}
