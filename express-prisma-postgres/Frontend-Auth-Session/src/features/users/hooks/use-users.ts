"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getErrorMessage } from "@/lib/api-client";
import { getUsers } from "../api";
import type { User } from "../types";

export function useUsers() {
  const router = useRouter();
  const [users, setUsers] = useState<User[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getUsers().then(({ ok, status, data }) => {
      // 401 = no cookie or token expired -> back to login
      if (status === 401) return router.push("/login");
      if (!ok) return setError(getErrorMessage(data));

      setUsers(data.data.users);
    });
  }, [router]);

  return { users, error, loading: !users && !error };
}
