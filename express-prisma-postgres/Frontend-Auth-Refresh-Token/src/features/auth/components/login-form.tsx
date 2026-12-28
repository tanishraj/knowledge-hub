"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLogin } from "../hooks/use-login";

export function LoginForm() {
  const { submit, error, loading } = useLogin();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    submit({
      email: String(form.get("email")),
      password: String(form.get("password")),
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}

      <Input label="Email" name="email" type="email" placeholder="you@example.com" required />
      <Input label="Password" name="password" type="password" required />

      <Button type="submit" disabled={loading} className="mt-2">
        {loading ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}
