import type { ReactNode } from "react";

interface FieldProps {
  id: string;
  label: string;
  visibleLabel?: boolean;
  hint?: string;
  error?: string | null;
  children: ReactNode;
}

export function Field({ id, label, visibleLabel, hint, error, children }: FieldProps) {
  return (
    <div className="field">
      <label className={visibleLabel ? undefined : "sr-only"} htmlFor={id}>{label}</label>
      {children}
      {hint && <p id={`${id}-hint`}>{hint}</p>}
      {error && <p id={`${id}-error`} className="field__error" role="alert">{error}</p>}
    </div>
  );
}
