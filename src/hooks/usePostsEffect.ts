import { useEffect, useState } from "react";
import { getPosts } from "../api/posts";
import type { Post } from "../types";

export function usePostsEffect() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    getPosts(signal)
      .then((data) => {
        if (!signal.aborted) setPosts(data);
      })
      .catch((cause: unknown) => {
        if (!signal.aborted) {
          setError(cause instanceof Error ? cause : new Error(String(cause)));
        }
      })
      .finally(() => {
        if (!signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, []);

  return { posts, loading, error };
}
