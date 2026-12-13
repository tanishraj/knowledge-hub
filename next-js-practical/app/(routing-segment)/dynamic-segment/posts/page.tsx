import Link from "next/link";

export interface Post {
  id: number;
  title: string;
  body: string;
}

export async function getPosts() {
  "use cache";
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  return await response.json();
}

export default async function PostsPage() {
  const posts = await getPosts();

  return (
    <div className="flex flex-col gap-4 container mx-auto">
      <h1 className="text-2xl font-bold">Static Page - Posts</h1>
      <div>
        <h2 className="text-lg font-bold">Posts List</h2>
        <p className="border-b my-2 border-gray-200" />
        <ul className="flex flex-col gap-2">
          {posts.map((post: Post) => (
            <li key={post.id} className="">
              <Link
                href={`/dynamic-segment/posts/${post.id}`}
                className="text-blue-500 underline"
              >
                <p className="font-bold">{post.title}</p>
              </Link>
              <p>{post.body}</p>
              <p className="border-b mt-2 border-gray-200" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
