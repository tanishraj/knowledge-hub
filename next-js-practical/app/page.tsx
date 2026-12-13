import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      <div className="container mx-auto px-4 py-4 flex flex-col flex-1 gap-4">
        <h1 className="text-2xl font-bold">Next.js Practical Example</h1>

        <div className="flex flex-col gap-4 bg-gray-100 p-4">
          <h3 className="text-lg font-bold">Routing Segments</h3>
          <ul className="flex flex-col gap-2">
            <li>
              <Link
                className="text-blue-500 underline"
                href="/dynamic-segment/posts"
              >
                Dynamic Segment
              </Link>
            </li>
            <li>
              <Link
                className="text-blue-500 underline"
                href="/nested-dynamic-segment/users"
              >
                Nested Dynamic Segment
              </Link>
            </li>
            <li>
              <Link className="text-blue-500 underline" href="/">
                Catch All Segment
              </Link>
            </li>
            <li>
              <Link className="text-blue-500 underline" href="">
                Optional Catch All Segment
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
