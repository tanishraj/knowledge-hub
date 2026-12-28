import Link from "next/link";
import { LoginForm } from "@/features/auth/components/login-form";

export const metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <>
      <h1 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">Welcome back</h1>
      <p className="mt-1 mb-6 text-sm text-zinc-500">Sign in to your account.</p>

      <LoginForm />

      <p className="mt-6 text-center text-sm text-zinc-500">
        No account?{" "}
        <Link href="/register" className="font-medium text-indigo-600 hover:underline dark:text-indigo-400">
          Create one
        </Link>
      </p>
    </>
  );
}
