import { useId, useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";
import { MAX_POST_LENGTH, PostSchema } from "../schemas/post";
import { Field } from "./Field";
import "./NewPostForm.css";

interface NewPostFormProps {
  onCreate: (content: string) => void;
}

export function NewPostForm({ onCreate }: NewPostFormProps) {
  const fieldId = useId();
  const [content, setContent] = useState("");
  const [error, setError] = useState<string | null>(null);
  const remaining = MAX_POST_LENGTH - content.length;

  const counterClass = remaining < 0
    ? "post-form__counter is-over"
    : remaining < 20
      ? "post-form__counter is-warning"
      : "post-form__counter";

  function publish() {
    const result = PostSchema.safeParse({ content });

    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Vérifie ton message.");
      return;
    }

    onCreate(result.data.content);
    setContent("");
    setError(null);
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
          aria-invalid={error !== null}
          aria-describedby={error ? `${fieldId}-hint ${fieldId}-error` : `${fieldId}-hint`}
          onChange={(event) => {
            setContent(event.target.value);
            setError(null);
          }}
          onKeyDown={handleKeyDown}
        />
      </Field>

      <div className="post-form__footer">
        <span className={counterClass}>{remaining} caractères restants</span>
        <button className="btn btn--primary" type="submit" disabled={!content.trim()}>
          Poster
        </button>
      </div>
    </form>
  );
}
