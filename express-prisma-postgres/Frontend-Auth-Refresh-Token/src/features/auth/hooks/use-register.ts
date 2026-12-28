"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { getErrorMessage } from "@/lib/api-client";
import { register } from "../api";
import type { RegisterInput } from "../types";

export function useRegister() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(input: RegisterInput) {
    setLoading(true);
    setError("");

    const { ok, data } = await register(input);
    setLoading(false);

    if (!ok) return setError(getErrorMessage(data));

    // Register does not set a cookie, so the user still has to sign in.
    router.push("/login");
  }

  return { submit, error, loading };
}
