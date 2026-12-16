
import type { Post } from "../types";
import { PostHeader } from "./PostHeader";
import { PostBody } from "./PostBody";
import { PostActions } from "./PostActions";
import { PostImageBody } from "./PostImageBody";
import "./PostCard.css";

interface PostCardProps {
  post: Post;
  currentUserId: string;
  onToggleLike: () => void;
  onDelete: () => void;
}

export function PostCard({ post, currentUserId, onToggleLike, onDelete }: PostCardProps) {
  return (
    <article className="post-card">
      <PostHeader
        author={post.author}
        createdAt={post.createdAt}
      />

      <PostBody content={post.content} />

      {post.kind === "image" && (
        <PostImageBody
          imageUrl={post.imageUrl}
          alt={`Image publiée par ${post.author.displayName}`}
        />
      )}

      <PostActions
        likes={post.likes}
        comments={post.comments}
        liked={post.likedByMe}
        onToggleLike={onToggleLike}
        {...(post.author.id === currentUserId ? { onDelete } : {})}
      />
    </article>
  );
}
