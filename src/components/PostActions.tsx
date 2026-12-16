import "./PostActions.css";

interface PostActionsProps {
  likes: number;
  comments: number;
  liked: boolean;
  onToggleLike: () => void;
  onDelete?: () => void;
}

export function PostActions({
  likes,
  comments,
  liked,
  onToggleLike,
  onDelete,
}: PostActionsProps) {
  return (
    <div className="post-actions">
      <button
        type="button"
        className="post-actions__btn"
        aria-pressed={liked}
        onClick={onToggleLike}
      >
        <span aria-hidden="true">{liked ? "♥" : "♡"}</span> {likes} J'aime
      </button>

      <button type="button" className="post-actions__btn">
        💬 {comments} Commentaires
      </button>

      {onDelete && (
        <button type="button" className="post-actions__btn" onClick={onDelete}>
          Supprimer
        </button>
      )}
    </div>
  );
}
