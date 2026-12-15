
import type { Post } from "../types";
import { PostCard } from "./PostCard";

interface FeedProps {
  posts: Post[];
}

export function Feed({ posts }: FeedProps) {
  if (posts.length === 0) {
    return (
      <section className="feed">
        <p className="empty-state">
          Aucun post pour l'instant.
        </p>
      </section>
    );
  }

  return (
    <section className="feed">
      <h2>Fil d'actualité</h2>

      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </section>
  );
}
