import ClientComponentCounter from "./_components/client-component-counter";
import ServerComponentMessage from "./_components/server-component-message";

export default function ServerClientComponentsPage() {
  return (
    <main className="container mx-auto space-y-6 px-4 py-6">
      <h1 className="text-2xl font-bold">Server and Client Components</h1>

      <ServerComponentMessage />
      <ClientComponentCounter />

      <p>
        The page stays a Server Component. Only the counter needs client
        JavaScript for its button and state.
      </p>
      <p>
        Try clicking the button: the count updates in your browser without
        reloading the page.
      </p>
    </main>
  );
}
