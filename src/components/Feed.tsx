
import type { Post } from "../types";
import { PostCard } from "./PostCard";

interface FeedProps {
  posts: Post[];
}

export function Feed({ posts }: FeedProps) {
  return (
    <section className="feed">
      <h2>Fil d'actualité</h2>

      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </section>
  );
}
