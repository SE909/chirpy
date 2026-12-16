import type { Post } from "../types";
import { PostCard } from "./PostCard";
import "./Feed.css";

interface FeedProps {
  posts: Post[];
  query: string;
  currentUserId: string | undefined;
  favoritesOnly: boolean;
}

export function Feed({ posts, query, currentUserId, favoritesOnly }: FeedProps) {
  if (posts.length === 0) {
    const emptyMessage = query
      ? `Aucun post ne contient « ${query} ».`
      : favoritesOnly ? "Aucun favori pour l’instant." : "Aucun post pour l’instant.";

    return (
      <section className="feed-empty">
        <p className="feed-empty__title">{emptyMessage}</p>
      </section>
    );
  }

  return (
    <section className="feed">
      <h2>Fil d'actualité</h2>
      {posts.map((post) => <PostCard key={post.id} post={post} currentUserId={currentUserId} />)}
    </section>
  );
}
