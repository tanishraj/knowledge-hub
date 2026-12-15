// Root Route: /dashboard

import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-4 container mx-auto">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <Link href="/dashboard/settings">Go to Settings</Link>
    </div>
  );
}
