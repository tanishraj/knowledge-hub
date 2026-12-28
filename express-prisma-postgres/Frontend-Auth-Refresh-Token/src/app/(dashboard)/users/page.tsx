import { UsersList } from "@/features/users/components/users-list";

export const metadata = { title: "Users" };

export default function UsersPage() {
  return (
    <>
      <h1 className="mb-1 text-2xl font-semibold">Users</h1>
      <p className="mb-8 text-sm text-zinc-500">This list is only returned when you are logged in.</p>
      <UsersList />
    </>
  );
}
