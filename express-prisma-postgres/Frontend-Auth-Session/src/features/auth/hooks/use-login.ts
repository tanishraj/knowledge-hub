"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { getErrorMessage } from "@/lib/api-client";
import { login } from "../api";
import type { LoginInput } from "../types";

export function useLogin() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(input: LoginInput) {
    setLoading(true);
    setError("");

    const { ok, data } = await login(input);
    setLoading(false);

    if (!ok) return setError(getErrorMessage(data));

    // The browser now holds the accessToken cookie — go to the protected page.
    router.push("/users");
  }

  return { submit, error, loading };
}
