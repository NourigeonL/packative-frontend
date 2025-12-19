import { Post } from "../type";
import LikeButton from "./LikeButton";

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <article className="group rounded-lg border border-solid border-black/8 bg-white p-6 transition-all hover:border-transparent hover:bg-black/4 dark:border-white/[.145] dark:bg-black dark:hover:bg-[#1a1a1a]">
      <h2 className="mb-3 text-2xl font-semibold leading-tight tracking-tight text-black dark:text-zinc-50 group-hover:text-zinc-700 dark:group-hover:text-zinc-200">
        {post.title}
      </h2>
      <div className="flex items-center gap-4">
        <LikeButton postId={post.id} initialLikes={post.likes} />
      </div>
    </article>
  );
}

