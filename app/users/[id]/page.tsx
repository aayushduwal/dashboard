import Link from "next/link";
import PostsClient from "@/components/PostsClient";
import { User, Post } from "@/types/user";

export default async function UserPostsPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const resolvedParams = await params;
  const { id } = resolvedParams;

  // Optional: fetch user data to display name
  const userRes = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
  const user: User | null = userRes.ok ? await userRes.json() : null;

  // Main requirement: Fetch posts
  const postsRes = await fetch(
    `https://jsonplaceholder.typicode.com/posts?userId=${id}`
  );
  if (!postsRes.ok) {
    return (
      <div className="min-h-screen p-8 max-w-4xl mx-auto">
        <p className="text-red-500 font-medium pb-4">Something went wrong while fetching posts</p>
        <Link href="/" className="text-blue-600 hover:underline">← Back to Dashboard</Link>
      </div>
    );
  }
  const posts: Post[] = await postsRes.json();

  return (
    <main className="min-h-screen p-8 max-w-4xl mx-auto">
      <div className="mb-6">
        <Link href="/" className="text-blue-600 hover:underline font-medium inline-flex items-center">
           ← Back to Users
        </Link>
      </div>
      
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">
          {user ? `${user.name}'s Profile` : `User ${id}`}
        </h1>
        {user && <p className="text-slate-600">{user.email}</p>}
      </div>

      <PostsClient initialPosts={posts} userId={Number(id)} />
    </main>
  );
}
