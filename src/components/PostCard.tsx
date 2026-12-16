import { useState } from "react";
import type { FormEvent } from "react";
import { useDeletePost, useEditPost, useToggleFavorite, useToggleLike } from "../hooks/postMutations";
import { PostSchema } from "../schemas/post";
import type { Post } from "../types";
import { PostHeader } from "./PostHeader";
import { PostBody } from "./PostBody";
import "./PostCard.css";
import "./PostActions.css";

interface PostCardProps {
  post: Post;
  currentUserId: string | undefined;
}

export function PostCard({ post, currentUserId }: PostCardProps) {
  const like = useToggleLike();
  const favorite = useToggleFavorite();
  const remove = useDeletePost();
  const edit = useEditPost();
  const [draft, setDraft] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const isOwner = post.author.id === currentUserId;
  const actionError = like.error ?? favorite.error ?? remove.error;

  function cancelEdit() {
    setDraft(null);
    setValidationError(null);
    edit.reset();
  }

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (draft === null || edit.isPending) return;

    const result = PostSchema.safeParse({ content: draft });
    if (!result.success) {
      setValidationError(result.error.issues[0]?.message ?? "Message invalide.");
      return;
    }
    setValidationError(null);
    edit.mutate({ id: post.id, content: result.data.content }, { onSuccess: cancelEdit });
  }

  return (
    <article className="post-card">
      <PostHeader author={post.author} createdAt={post.createdAt} />
      {draft === null ? <PostBody content={post.content} /> : (
        <form onSubmit={save}>
          <label>
            Modifier le message
            <textarea value={draft} disabled={edit.isPending} onChange={(event) => {
              setDraft(event.target.value);
              setValidationError(null);
              edit.reset();
            }} />
          </label>
          {(validationError || edit.error) && (
            <p role="alert">{validationError ?? edit.error?.message}</p>
          )}
          <button type="submit" disabled={edit.isPending}>Enregistrer</button>
          <button type="button" disabled={edit.isPending} onClick={cancelEdit}>Annuler</button>
        </form>
      )}
      <div className="post-actions">
        <button type="button" className="post-actions__btn" aria-pressed={post.likedByMe}
          disabled={like.isPending} onClick={() => like.mutate(post.id)}>
          {post.likedByMe ? "♥" : "♡"} {post.likes} J'aime
        </button>
        <button type="button" className="post-actions__btn" aria-pressed={Boolean(post.favoritedByMe)}
          disabled={favorite.isPending} onClick={() => favorite.mutate(post.id)}>
          Favori
        </button>
        {isOwner && draft === null && (
          <>
            <button type="button" className="post-actions__btn" disabled={remove.isPending}
              onClick={() => setDraft(post.content)}>Modifier</button>
            <button type="button" className="post-actions__btn" disabled={remove.isPending}
              onClick={() => remove.mutate(post.id)}>Supprimer</button>
          </>
        )}
      </div>
      {actionError && <p role="alert">{actionError.message}</p>}
    </article>
  );
}
