import { cacheLife, cacheTag } from "next/cache";

export interface Post {
  id: number;
  title: string;
  body: string;
}

async function getPosts() {
  "use cache";
  cacheLife("hours");
  cacheTag("posts");

  const apiResponse = await fetch("https://jsonplaceholder.typicode.com/posts");
  return await apiResponse.json();
}

export default async function ISR() {
  const posts = await getPosts();

  return (
    <div className="flex flex-col gap-4 container mx-auto">
      <h1 className="text-2xl font-bold">ISR - using `use cache`</h1>
      <div>
        <h2 className="text-lg font-bold">Posts List</h2>
        <p className="border-b my-2 border-gray-200" />
        <ul className="flex flex-col gap-2">
          {posts.map((post: Post) => (
            <li key={post.id} className="">
              <p className="font-bold">{post.title}</p>
              <p>{post.body}</p>
              <p className="border-b mt-2 border-gray-200" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
