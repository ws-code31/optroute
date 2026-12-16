import { useState } from "react";
import { login } from "../lib/api.js";

export default function Login({ onSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await login(email, password);
      onSuccess();
    } catch (err) {
      setError(
        err.status === 429
          ? "Trop de tentatives. Réessayez dans quelques minutes."
          : err.status === 401
          ? "E-mail ou mot de passe incorrect."
          : "Connexion impossible. Réessayez."
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={submit}>
        <h1>OptRoute</h1>
        <p className="login-sub">Connectez-vous pour accéder à l'application.</p>
        <label>
          <span>E-mail</span>
          <input type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} required autoFocus />
        </label>
        <label>
          <span>Mot de passe</span>
          <input type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </label>
        {error && <div className="error-box">{error}</div>}
        <button type="submit" className="optimize-btn" disabled={busy || !email || !password}>
          {busy ? "Connexion…" : "Se connecter"}
        </button>
      </form>
    </div>
  );
}
