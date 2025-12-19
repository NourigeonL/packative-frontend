import { Post } from "../type";
import AddPostButton from "./AddPostButton";
import PostCard from "./PostCard";

async function getPosts(): Promise<Post[]> {
  try {
    const res = await fetch("http://localhost:3001/posts", {
      cache: "no-store", // Always fetch fresh data
    });

    if (!res.ok) {
      throw new Error("Failed to fetch posts");
    }

    return res.json();
  } catch (error) {
    console.error("Error fetching posts:", error);
    return [];
  }
}

export default async function PostsPage() {
  const posts = await getPosts();

  return (
    <div className="flex min-h-screen items-start justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-4xl flex-col py-16 px-8 bg-white dark:bg-black sm:px-16">
        <div className="mb-12 flex items-start justify-between gap-4">
          <div>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight text-black dark:text-zinc-50 mb-4">
              Blog Posts
            </h1>
            <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">
              Discover all our latest posts
            </p>
          </div>
          <AddPostButton />
        </div>

        {posts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <p className="text-lg text-zinc-600 dark:text-zinc-400">
              No posts found.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-1">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

