import { useId, useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";
import { MAX_POST_LENGTH, PostSchema } from "../schemas/post";
import { useCreatePost } from "../hooks/postMutations";
import { Field } from "./Field";
import "./NewPostForm.css";

interface NewPostFormProps {
  onPublished: () => void;
}

export function NewPostForm({ onPublished }: NewPostFormProps) {
  const create = useCreatePost();
  const fieldId = useId();
  const [content, setContent] = useState("");
  const [validationError, setError] = useState<string | null>(null);
  const error = validationError ?? create.error?.message ?? null;
  const remaining = MAX_POST_LENGTH - content.length;

  const counterClass = remaining < 0
    ? "post-form__counter is-over"
    : remaining < 20
      ? "post-form__counter is-warning"
      : "post-form__counter";

  function publish() {
    if (create.isPending) return;
    const result = PostSchema.safeParse({ content });

    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Vérifie ton message.");
      return;
    }

    setError(null);
    create.mutate(result.data.content, {
      onSuccess: () => {
        setContent("");
        onPublished();
      },
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    publish();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && (event.ctrlKey || event.metaKey) && !event.nativeEvent.isComposing) {
      event.preventDefault();
      if (!event.repeat) publish();
    }
  }

  return (
    <form className="post-form" onSubmit={handleSubmit} noValidate>
      <Field
        id={fieldId}
        label="Votre message"
        hint={`${MAX_POST_LENGTH} caractères maximum`}
        error={error}
      >
        <textarea
          id={fieldId}
          rows={3}
          placeholder="Quoi de neuf ?"
          value={content}
          disabled={create.isPending}
          aria-invalid={error !== null}
          aria-describedby={error ? `${fieldId}-hint ${fieldId}-error` : `${fieldId}-hint`}
          onChange={(event) => {
            setContent(event.target.value);
            setError(null);
            create.reset();
          }}
          onKeyDown={handleKeyDown}
        />
      </Field>

      <div className="post-form__footer">
        <span className={counterClass}>{remaining} caractères restants</span>
        <button className="btn btn--primary" type="submit" disabled={create.isPending || !content.trim()}>
          Poster
        </button>
      </div>
    </form>
  );
}
