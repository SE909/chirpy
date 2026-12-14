
interface PostActionsProps {
  likes: number;
  comments: number;
}

export function PostActions({ likes, comments }: PostActionsProps) {
  return (
    <div className="post-actions">
      <button type="button">
        ❤️ {likes} J'aime
      </button>

      <button type="button">
        💬 {comments} Commentaires
      </button>
    </div>
  );
}
