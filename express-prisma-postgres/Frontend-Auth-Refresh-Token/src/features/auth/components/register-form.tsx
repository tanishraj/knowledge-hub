"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRegister } from "../hooks/use-register";

export function RegisterForm() {
  const { submit, error, loading } = useRegister();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    submit({
      name: String(form.get("name")).trim(),
      email: String(form.get("email")),
      password: String(form.get("password")),
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}

      <Input label="Name (optional)" name="name" placeholder="Jane Doe" />
      <Input label="Email" name="email" type="email" placeholder="you@example.com" required />
      <Input label="Password" name="password" type="password" placeholder="8–15 characters" required />

      <Button type="submit" disabled={loading} className="mt-2">
        {loading ? "Creating account…" : "Create account"}
      </Button>
    </form>
  );
}
