import { useState } from "react";
import type { FormEvent } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router";
import type { Location } from "react-router";
import { Field } from "../components/Field";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import "./AuthPage.css";

export function LoginPage() {
  const { login, status } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const from = (location.state as { from?: Location } | null)?.from;
  const destination = from ? { pathname: from.pathname, search: from.search, hash: from.hash } : "/feed";
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setError(null);
    setPending(true);
    try {
      await login(username, password);
      navigate(destination, { replace: true });
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Connexion impossible.");
      setPending(false);
    }
  }

  if (status === "authed") return <Navigate to={pending ? destination : "/feed"} replace />;
  if (status === "loading") return <p role="status">Vérification de la session…</p>;

  return (
    <Layout header={<Header />}>
      <form className="auth-form" onSubmit={(event) => void submit(event)}>
        <h2>Connexion</h2>
        <fieldset disabled={pending}>
          <Field id="login-username" label="Identifiant" visibleLabel>
            <input id="login-username" autoComplete="username" required value={username}
              onChange={(event) => setUsername(event.target.value)} />
          </Field>
          <Field id="login-password" label="Mot de passe" visibleLabel>
            <input id="login-password" type="password" autoComplete="current-password" required
              value={password} onChange={(event) => setPassword(event.target.value)} />
          </Field>
          <button className="btn btn--primary" type="submit">Se connecter</button>
        </fieldset>
        {error && <p className="field__error" role="alert">{error}</p>}
        <p>Pas encore de compte ? <Link to="/register">Créer un compte</Link></p>
      </form>
    </Layout>
  );
}
