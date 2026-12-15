import Link from "next/link";

export default function Page1() {
  return (
    <div className="flex flex-col gap-4 container mx-auto">
      <h1 className="text-2xl font-bold">Page-1</h1>

      <div className="flex flex-col gap-4">
        <Link
          href={{
            pathname: "/page-2",
            query: {
              name: "Alex",
              role: "Admin",
            },
          }}
        >
          <button className="btn-primary">
            Go to Profile (Server Component)
          </button>
        </Link>

        <Link
          href={{
            pathname: "/client-page",
            query: {
              name: "Alex",
              role: "Admin",
            },
          }}
        >
          <button className="btn-primary">
            Go to Profile (Client Component)
          </button>
        </Link>
      </div>
    </div>
  );
}
