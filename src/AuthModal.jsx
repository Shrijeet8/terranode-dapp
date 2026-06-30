import { useState } from "react";
import {
  signInEmail,
  signUpEmail,
  signInGoogle,
  firebaseReady,
} from "./firebase";

function friendlyError(code) {
  const map = {
    "auth/invalid-email": "That email address doesn't look right.",
    "auth/user-not-found": "No account on file for that email.",
    "auth/wrong-password": "Incorrect password.",
    "auth/invalid-credential": "Email or password is incorrect.",
    "auth/email-already-in-use": "An account already exists for that email.",
    "auth/weak-password": "Password needs at least 6 characters.",
    "auth/popup-closed-by-user": "Google sign-in was closed before finishing.",
  };
  return map[code] || "Something went wrong. Please try again.";
}

function AuthModal({ onClose }) {
  const [mode, setMode] = useState("signin"); // 'signin' | 'signup'
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (!firebaseReady) {
    return (
      <div className="modal-backdrop" onClick={onClose}>
        <div className="deed-card" onClick={(e) => e.stopPropagation()}>
          <p className="form-error">
            Firebase isn't configured yet. Add your project keys to{" "}
            <code>.env</code> (see <code>.env.example</code>) and restart the
            dev server.
          </p>
          <button className="connect" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      if (mode === "signup") {
        await signUpEmail(email, password, name);
      } else {
        await signInEmail(email, password);
      }
      onClose();
    } catch (err) {
      setError(friendlyError(err.code));
    } finally {
      setBusy(false);
    }
  };

  const handleGoogle = async () => {
    setError("");
    setBusy(true);
    try {
      await signInGoogle();
      onClose();
    } catch (err) {
      setError(friendlyError(err.code));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="deed-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">
          ×
        </button>

        <div className="meridian">
          <span>Ledgerstone Estates</span>
          <span>{mode === "signup" ? "New Account" : "Sign In"}</span>
        </div>

        <h2 className="deed-title">
          {mode === "signup" ? "Open an account" : "Welcome back"}
        </h2>
        <p className="deed-sub">
          {mode === "signup"
            ? "Register to browse listings and connect a wallet."
            : "Sign in to access the registry and your wallet tools."}
        </p>

        <form onSubmit={handleSubmit}>
          {mode === "signup" && (
            <div className="field-block">
              <label className="field-label" htmlFor="name">
                Full name
              </label>
              <input
                id="name"
                className="uri"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jordan Reyes"
              />
            </div>
          )}

          <div className="field-block">
            <label className="field-label" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              className="uri"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </div>

          <div className="field-block">
            <label className="field-label" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              className="uri"
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>

          {error && <p className="form-error">{error}</p>}

          <button className="mint" type="submit" disabled={busy}>
            {busy
              ? "Please wait…"
              : mode === "signup"
                ? "Create Account"
                : "Sign In"}
          </button>
        </form>

        <div className="divider">
          <span>or</span>
        </div>

        <button className="google-btn" onClick={handleGoogle} disabled={busy}>
          <svg viewBox="0 0 18 18" width="16" height="16" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.9c1.7-1.56 2.7-3.86 2.7-6.62z"
            />
            <path
              fill="#34A853"
              d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.9-2.26c-.8.54-1.84.86-3.06.86-2.35 0-4.34-1.58-5.05-3.71H.96v2.33A9 9 0 0 0 9 18z"
            />
            <path
              fill="#FBBC05"
              d="M3.95 10.71A5.4 5.4 0 0 1 3.67 9c0-.59.1-1.17.28-1.71V4.96H.96A9 9 0 0 0 0 9c0 1.45.35 2.83.96 4.04l2.99-2.33z"
            />
            <path
              fill="#EA4335"
              d="M9 3.58c1.32 0 2.51.45 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0A9 9 0 0 0 .96 4.96l2.99 2.33C4.66 5.16 6.65 3.58 9 3.58z"
            />
          </svg>
          Continue with Google
        </button>

        <p className="deed-toggle">
          {mode === "signup" ? (
            <>
              Already registered?{" "}
              <button type="button" onClick={() => setMode("signin")}>
                Sign in
              </button>
            </>
          ) : (
            <>
              New here?{" "}
              <button type="button" onClick={() => setMode("signup")}>
                Create an account
              </button>
            </>
          )}
        </p>
      </div>
    </div>
  );
}

export default AuthModal;
