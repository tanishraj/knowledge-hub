"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { getErrorMessage } from "@/lib/api-client";
import { logout } from "../api";

export function useLogout() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit() {
    if (loading) return;

    setLoading(true);
    setError("");

    try {
      const { ok, data } = await logout();

      if (!ok) {
        setError(getErrorMessage(data));
        return;
      }

      router.push("/login");
    } catch {
      setError("Unable to log out. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return { submit, error, loading };
}
