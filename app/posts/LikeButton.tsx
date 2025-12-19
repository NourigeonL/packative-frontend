"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface LikeButtonProps {
  postId: number;
  initialLikes: number;
}

export default function LikeButton({ postId, initialLikes }: LikeButtonProps) {
  const [likes, setLikes] = useState(initialLikes);
  const [isLiking, setIsLiking] = useState(false);
  const router = useRouter();

  const handleLike = async () => {
    if (isLiking) return;

    // Optimistic update
    const newLikes = likes + 1;
    setLikes(newLikes);
    setIsLiking(true);

    try {
      const res = await fetch(`http://localhost:3001/posts/${postId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ likes: newLikes }),
      });

      if (!res.ok) {
        throw new Error("Failed to like post");
      }

      // Refresh to get the actual updated count from the server
      router.refresh();
    } catch (error) {
      console.error("Error liking post:", error);
      // Revert optimistic update on error
      setLikes((prev) => prev - 1);
      alert("Failed to like post. Please try again.");
    } finally {
      setIsLiking(false);
    }
  };

  return (
    <button
      onClick={handleLike}
      disabled={isLiking}
      className="flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium text-zinc-600 transition-colors hover:bg-black/4 hover:text-black disabled:opacity-50 disabled:cursor-not-allowed dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-zinc-50"
    >
      <svg
        className={`h-5 w-5 transition-transform ${isLiking ? "scale-110" : ""}`}
        fill="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
      <span>
        {likes} {likes === 1 ? "like" : "likes"}
      </span>
    </button>
  );
}

