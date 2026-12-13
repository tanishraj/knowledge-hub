/**
 * In order to make the SSR page as SSG for a static route
 * we need to cache the api data using "use cache" modern method
 * in next.js 16 version.
 */

export interface Post {
  id: number;
  title: string;
  body: string;
}

export async function getPosts() {
  const apiResponse = await fetch(
    "https://jsonplaceholder.typicode.com/posts",
    {
      cache: "force-cache",
    },
  );
  return apiResponse.json();
}

export default async function SSG() {
  const posts = await getPosts();

  return (
    <div className="flex flex-col gap-4 container mx-auto">
      <h1 className="text-2xl font-bold">Static Page - SSG</h1>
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
