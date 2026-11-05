"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";
import { loginAction } from "./actions";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    startTransition(async () => {
      const res = await loginAction(email, password);
      if (res.ok) router.refresh();
      else setError(res.error);
    });
  }

  return (
    <main className="min-h-screen bg-bege-light flex items-center justify-center px-4">
      <form
        onSubmit={submit}
        className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-[0_10px_40px_-12px_rgba(12,26,20,0.18)] border border-ink-border"
      >
        <div className="mb-8 flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-verde-light text-verde-dark">
            <Lock size={18} />
          </span>
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-ink-faint">Acesso restrito</p>
            <h1 className="font-display text-xl text-ink">Entrar</h1>
          </div>
        </div>

        <label className="mb-1.5 block text-sm text-ink-mid" htmlFor="email">
          E-mail
        </label>
        <input
          id="email"
          type="email"
          autoComplete="username"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mb-4 w-full rounded-lg border border-ink-border bg-surface-subtle px-3.5 py-2.5 text-ink outline-none transition focus:border-verde focus:bg-white focus:ring-2 focus:ring-verde/20"
        />

        <label className="mb-1.5 block text-sm text-ink-mid" htmlFor="password">
          Senha
        </label>
        <input
          id="password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mb-6 w-full rounded-lg border border-ink-border bg-surface-subtle px-3.5 py-2.5 text-ink outline-none transition focus:border-verde focus:bg-white focus:ring-2 focus:ring-verde/20"
        />

        {error && (
          <p role="alert" className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={pending}
          className="w-full rounded-full bg-verde py-3 text-sm font-medium text-white transition hover:bg-verde-dark disabled:opacity-60"
        >
          {pending ? "Verificando…" : "Entrar"}
        </button>
      </form>
    </main>
  );
}
