import { useState } from "react";
import type { FormEvent } from "react";
import { Link, Navigate } from "react-router";
import { Field } from "../components/Field";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import { RegisterSchema } from "../schemas/register";
import "./AuthPage.css";

const fields = [
  { name: "username", label: "Identifiant", autoComplete: "username", type: "text" },
  { name: "displayName", label: "Nom affiché", autoComplete: "nickname", type: "text" },
  { name: "password", label: "Mot de passe", autoComplete: "new-password", type: "password" },
] as const;

type FieldName = (typeof fields)[number]["name"];

export function RegisterPage() {
  const { register, status } = useAuth();
  const [values, setValues] = useState({ username: "", displayName: "", password: "" });
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setServerError(null);

    const parsed = RegisterSchema.safeParse(values);
    if (!parsed.success) {
      const errorsByField: Partial<Record<FieldName, string>> = {};
      for (const { name } of fields) {
        const issue = parsed.error.issues.find((entry) => entry.path[0] === name);
        if (issue) errorsByField[name] = issue.message;
      }
      setErrors(errorsByField);
      return;
    }

    setErrors({});
    setPending(true);
    try {
      const { username, password, displayName } = parsed.data;
      await register(username, password, displayName);
    } catch (cause) {
      setServerError(cause instanceof Error ? cause.message : "Inscription impossible.");
      setPending(false);
    }
  }

  if (status === "authed") return <Navigate to="/feed" replace />;
  if (status === "loading") return <p role="status">Vérification de la session…</p>;

  return (
    <Layout header={<Header />}>
      <form className="auth-form" onSubmit={(event) => void submit(event)} noValidate>
        <h2>Créer un compte</h2>
        <fieldset disabled={pending}>
          {fields.map(({ name, label, autoComplete, type }) => {
            const id = `register-${name}`;
            const error = errors[name];
            return (
              <Field key={name} id={id} label={label} visibleLabel error={error ?? null}>
                <input id={id} type={type} autoComplete={autoComplete} value={values[name]}
                  aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined}
                  onChange={(event) => {
                    setValues({ ...values, [name]: event.target.value });
                    setErrors({ ...errors, [name]: "" });
                    setServerError(null);
                  }} />
              </Field>
            );
          })}
          <button className="btn btn--primary" type="submit">S'inscrire</button>
        </fieldset>
        {serverError && <p className="field__error" role="alert">{serverError}</p>}
        <p>Déjà un compte ? <Link to="/login">Se connecter</Link></p>
      </form>
    </Layout>
  );
}
