export interface Post {
  id: number;
  title: string;
  body: string;
}

export async function getUserPosts(userId: number) {
  "use cache";
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/users/${userId}/posts`,
  );
  return await response.json();
}

export default async function UserPostsPage({
  params,
}: {
  params: Promise<{ id: number }>;
}) {
  const { id } = await params;
  const usersPosts = await getUserPosts(id);

  return (
    <div className="flex flex-col gap-4 container mx-auto">
      <h1 className="text-2xl font-bold">
        Nested Dynamic Route Segment - User&apos;s Posts
      </h1>
      <div>
        <h2 className="text-lg font-bold">Posts List</h2>
        <p className="border-b my-2 border-gray-200" />
        <ul className="flex flex-col gap-2">
          {usersPosts.map((post: Post) => (
            <li key={post.id}>
              <p>{post.title}</p>
              <p>{post.body}</p>
              <p className="border-b mt-2 border-gray-200" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
