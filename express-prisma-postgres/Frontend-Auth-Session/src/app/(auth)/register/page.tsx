import Link from "next/link";
import { RegisterForm } from "@/features/auth/components/register-form";

export const metadata = { title: "Create account" };

export default function RegisterPage() {
  return (
    <>
      <h1 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">Create an account</h1>
      <p className="mt-1 mb-6 text-sm text-zinc-500">It only takes a few seconds.</p>

      <RegisterForm />

      <p className="mt-6 text-center text-sm text-zinc-500">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-indigo-600 hover:underline dark:text-indigo-400">
          Sign in
        </Link>
      </p>
    </>
  );
}
