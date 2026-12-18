'use client';

import { useEffect, useState, type FormEvent, type PropsWithChildren } from 'react';

type AuthResponse = {
  authenticated?: boolean;
  error?: string;
};

export function AccessGate({ children }: PropsWithChildren) {
  const [authenticated, setAuthenticated] = useState(false);
  const [checking, setChecking] = useState(true);
  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  async function checkSession() {
    setChecking(true);
    setError('');
    try {
      const response = await fetch('/api/auth/session', { cache: 'no-store' });
      if (!response.ok) throw new Error('Unable to verify sign-in.');
      const data = (await response.json()) as AuthResponse;
      setAuthenticated(Boolean(data.authenticated));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to verify sign-in.');
    } finally {
      setChecking(false);
    }
  }

  useEffect(() => {
    void checkSession();
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: loginId, password })
      });
      const data = (await response.json()) as AuthResponse;
      if (!response.ok) throw new Error(data.error || 'Sign-in failed.');
      setAuthenticated(Boolean(data.authenticated));
      setPassword('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign-in failed.');
    } finally {
      setSubmitting(false);
    }
  }

  if (authenticated) return <>{children}</>;

  return (
    <main className="access-page">
      <section className="access-card" aria-labelledby="access-title">
        <p className="access-kicker mono">F3 / RESTRICTED ACCESS</p>
        <h1 className="access-title display-italic" id="access-title">
          SIGN IN
        </h1>
        {checking ? (
          <p className="access-status" role="status">
            Checking sign-in...
          </p>
        ) : (
          <form className="access-form" onSubmit={submit}>
            <label className="access-label" htmlFor="access-id">
              ID
            </label>
            <input
              autoComplete="username"
              className="text-input access-input"
              id="access-id"
              name="id"
              onChange={(event) => setLoginId(event.target.value)}
              required
              type="text"
              value={loginId}
            />
            <label className="access-label" htmlFor="access-password">
              Password
            </label>
            <input
              autoComplete="current-password"
              className="text-input access-input"
              id="access-password"
              name="password"
              onChange={(event) => setPassword(event.target.value)}
              required
              type="password"
              value={password}
            />
            {error && (
              <p className="access-error" role="alert">
                {error}
              </p>
            )}
            <button className="btn-send access-submit" disabled={submitting} type="submit">
              {submitting ? 'Signing in...' : 'Sign in'}
            </button>
          </form>
        )}
      </section>
    </main>
  );
}
