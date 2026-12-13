export interface Post {
  id: number;
  title: string;
  body: string;
}

export async function getPosts() {
  const apiResponse = await fetch("https://jsonplaceholder.typicode.com/posts");

  if (!apiResponse.ok) {
    throw new Error("Failed to fetch posts");
  }

  return apiResponse.json();
}

export async function getPostById(id: string): Promise<Post> {
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${id}`,
    {
      cache: "force-cache",
    },
  );

  if (!response.ok) {
    throw new Error("Failed to fetch post");
  }

  return response.json();
}

export async function generateStaticParams() {
  const posts: Post[] = await getPosts();

  // Returns: [{ id: '1' }, { id: '2' }, ...]
  return posts.slice(0, 10).map((post) => ({
    id: post.id.toString(),
  }));
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await getPostById(id);

  return (
    <div className="flex flex-col gap-4 container mx-auto">
      <h1 className="text-2xl font-bold">Dynamic Routes - SSG</h1>
      <div>
        <h2 className="text-lg font-bold">{`Post ${id}`}</h2>
        <p className="border-b my-2 border-gray-200" />
        <div key={post.id} className="">
          <p className="font-bold">{post.title}</p>
          <p>{post.body}</p>
          <p className="border-b mt-2 border-gray-200" />
        </div>
      </div>
    </div>
  );
}
