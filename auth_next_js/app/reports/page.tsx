import { requirePermission } from "@/lib/auth";

export default async function ReportsPage() {
  await requirePermission("reports:view");

  return (
    <h1 className="p-8 text-2xl font-bold">Reports (manager and admin only)</h1>
  );
}
