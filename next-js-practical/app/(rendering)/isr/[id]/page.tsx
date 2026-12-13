import { cacheLife, cacheTag } from "next/cache";
import { revalidatePost } from "./_server-action";

export interface Post {
  id: string;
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

async function getPostById(id: string): Promise<Post> {
  const apiResponse = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${id}`,
    {
      cache: "force-cache",
      next: {
        revalidate: 3600,
        tags: [`post-${id}`],
      },
    },
  );
  return await apiResponse.json();
}

export async function generateStaticParams() {
  const posts = await getPosts();

  return posts.slice(0, 10).map((post: Post) => ({
    id: String(post.id),
  }));
}

export default async function ISR({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await getPostById(id);

  return (
    <div className="flex flex-col gap-4 container mx-auto">
      <h1 className="text-2xl font-bold">
        ISR - Incremental Static Regeneration (SSG + Revalidation)
      </h1>
      <div>
        <h2 className="text-lg font-bold">{`Post ${id}`}</h2>
        <p className="border-b my-2 border-gray-200" />
        <div key={post.id} className="">
          <p className="font-bold">{post.title}</p>
          <p>{post.body}</p>
          <p className="border-b mt-2 border-gray-200" />
        </div>
      </div>
      <form action={revalidatePost.bind(null, post.id)}>
        <button className="btn-primary" type="submit">
          Revalidate Post
        </button>
      </form>
    </div>
  );
}
