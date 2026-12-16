import type { Post } from "../types";
import { PostCard } from "./PostCard";
import "./Feed.css";

interface FeedProps {
  posts: Post[];
  query: string;
  currentUserId: string;
  onToggleLike: (postId: string) => void;
  onDelete: (postId: string) => void;
}

export function Feed({ posts, query, currentUserId, onToggleLike, onDelete }: FeedProps) {
  if (posts.length === 0) {
    return (
      <section className="feed-empty">
        <p className="feed-empty__title">
          {query ? `Aucun post ne contient « ${query} ».` : "Aucun post pour l'instant."}
        </p>
      </section>
    );
  }

  return (
    <section className="feed">
      <h2>Fil d'actualité</h2>

      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          currentUserId={currentUserId}
          onToggleLike={() => onToggleLike(post.id)}
          onDelete={() => onDelete(post.id)}
        />
      ))}
    </section>
  );
}
