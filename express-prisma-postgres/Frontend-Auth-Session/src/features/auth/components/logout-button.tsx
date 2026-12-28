"use client";

import { Button } from "@/components/ui/button";
import { useLogout } from "../hooks/use-logout";

export function LogoutButton() {
  const { submit, error, loading } = useLogout();

  return (
    <div className="flex flex-col items-end gap-2">
      <Button type="button" variant="ghost" onClick={submit} disabled={loading} aria-busy={loading}>
        {loading ? "Logging out…" : "Log out"}
      </Button>
      {error && (
        <p role="alert" className="text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
