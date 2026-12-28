import { LogoutButton } from "@/features/auth/components/logout-button";

// Shared shell for every signed-in page (header + logout).
export default function DashboardLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex flex-1 flex-col">
      <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-4">
          <span className="font-semibold">Auth Session</span>
          <LogoutButton />
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl px-4 py-10">{children}</main>
    </div>
  );
}
