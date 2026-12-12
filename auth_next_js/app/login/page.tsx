import { login } from "./actions";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <main className="flex min-h-screen items-center justify-center">
      <form action={login} className="w-80 space-y-3 rounded-lg border p-6">
        <h1 className="text-xl font-bold">Log in</h1>
        <input
          name="email"
          type="email"
          placeholder="Email"
          required
          className="w-full rounded border px-3 py-2"
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          required
          className="w-full rounded border px-3 py-2"
        />
        {error && (
          <p className="text-sm text-red-600">Invalid email or password</p>
        )}
        <button className="w-full rounded bg-blue-600 p-2 text-white">
          Log in
        </button>
        <p className="text-xs text-gray-500">
          admin@acme.com / admin123 · manager@acme.com / manager123 ·
          user@acme.com / user123
        </p>
      </form>
    </main>
  );
}
