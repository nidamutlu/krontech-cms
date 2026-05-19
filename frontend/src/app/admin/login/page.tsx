'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Mail, Lock, ArrowRight, AlertCircle, ShieldCheck } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const base = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
      const res = await fetch(`${base}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.message || 'Invalid credentials');
      }
      const data = await res.json();
      const token = data.access_token;
      const user = data.user;
      if (!token || !user) {
        throw new Error('Unexpected response from server');
      }
      localStorage.setItem('kron_token', token);
      localStorage.setItem('kron_user', JSON.stringify(user));
      document.cookie = `kron_token=${token}; path=/; max-age=604800; samesite=lax`;
      router.replace('/admin');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setLoading(false);
    }
  }

  return (
      <div className="relative min-h-screen overflow-hidden bg-ink-950">
        <div className="absolute inset-0 -z-10 bg-grid opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_70%)]" />
        <div className="absolute left-1/2 top-0 -z-10 h-[600px] w-[1200px] -translate-x-1/2 rounded-full bg-brand-600/15 blur-3xl" />
        <div className="absolute bottom-0 left-1/4 -z-10 size-[400px] rounded-full bg-brand-700/10 blur-3xl" />

        <div className="container-wide flex min-h-screen items-center justify-center py-12">
          <div className="w-full max-w-md">
            <Link href="/en" className="group mb-8 flex items-center justify-center gap-2.5">
            <span className="relative flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 shadow-glow-brand transition-transform group-hover:scale-105">
              <span className="font-display text-xl font-bold text-white">K</span>
            </span>
              <span className="font-display text-2xl font-semibold tracking-tight text-white">
              Kron<span className="text-brand-400">.</span>
              <span className="ml-2 align-middle text-xs font-medium uppercase tracking-widest text-brand-300/80">CMS</span>
            </span>
            </Link>

            <div className="text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-brand-300 backdrop-blur">
                <ShieldCheck className="size-3.5" />
                Admin Console
              </div>
              <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
                <span className="gradient-text">Welcome back</span>
              </h1>
              <p className="mt-3 text-sm text-ink-300">
                Sign in to manage products, content, and form submissions.
              </p>
            </div>

            <form
                onSubmit={handleSubmit}
                className="mt-10 rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-7 backdrop-blur-xl"
            >
              <div className="space-y-5">
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-ink-200">
                    Email address
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-ink-400" />
                    <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full rounded-xl border border-white/10 bg-ink-900/50 py-3 pl-11 pr-4 text-sm text-white placeholder:text-ink-500 transition-colors focus:border-brand-500/50 focus:bg-ink-900/80 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="password" className="mb-2 block text-sm font-medium text-ink-200">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-ink-400" />
                    <input
                        id="password"
                        type="password"
                        autoComplete="current-password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full rounded-xl border border-white/10 bg-ink-900/50 py-3 pl-11 pr-4 text-sm text-white placeholder:text-ink-500 transition-colors focus:border-brand-500/50 focus:bg-ink-900/80 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                    />
                  </div>
                </div>

                {error && (
                    <div className="flex items-start gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                      <AlertCircle className="mt-0.5 size-4 flex-shrink-0" />
                      <span>{error}</span>
                    </div>
                )}

                <button
                    type="submit"
                    disabled={loading}
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-brand-600 px-6 py-3.5 text-sm font-semibold text-white shadow-glow-brand transition-all hover:from-brand-400 hover:to-brand-500 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                      <>
                        <span className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                        Signing in…
                      </>
                  ) : (
                      <>
                        Sign in
                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                      </>
                  )}
                </button>
              </div>
            </form>

            <p className="mt-6 text-center text-xs text-ink-400">
              Authorized personnel only. All sessions are logged.
            </p>
          </div>
        </div>
      </div>
  );
}