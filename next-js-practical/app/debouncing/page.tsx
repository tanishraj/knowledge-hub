import UserList from "./user-list";

export default function Debouncing() {
  return (
    <div className="container mx-auto flex flex-col gap-4">
      <h1 className="text-2xl font-bold">Debouncing Example</h1>
      <p>Searches run after you stop typing for 500 milliseconds.</p>
      <UserList />
    </div>
  );
}
