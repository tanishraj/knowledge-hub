// Root Route: /dashboard

import Link from "next/link";

export default function DashboardPage() {
  return (
    <div>
      <h1>Dashboard</h1>
      <Link href="/dashboard/settings">Go to Settings</Link>
    </div>
  );
}
