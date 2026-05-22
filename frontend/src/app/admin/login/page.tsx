'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Mail, Lock, ArrowRight, AlertCircle, ShieldCheck } from 'lucide-react';
import { KronLogo } from '../../../components/KronLogo';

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
      <div className="relative min-h-screen overflow-hidden bg-[var(--admin-page,#f5f7fa)]">
        {/* Subtle corporate grid + soft brand glow on a light surface */}
        <div className="absolute inset-0 -z-10 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_75%)]" />
        <div className="absolute left-1/2 top-0 -z-10 h-[600px] w-[1200px] -translate-x-1/2 rounded-full bg-brand-500/[0.06] blur-3xl" />
        <div className="absolute bottom-0 left-1/4 -z-10 size-[400px] rounded-full bg-brand-500/[0.04] blur-3xl" />

        <div className="container-wide flex min-h-screen items-center justify-center py-12">
          <div className="w-full max-w-md">
            <Link href="/en" className="group mb-8 flex items-center justify-center transition-transform hover:scale-[1.02]">
              <KronLogo size="md" />
            </Link>

            <div className="text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-500/25 bg-brand-500/[0.06] px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-brand-700 backdrop-blur">
                <ShieldCheck className="size-3.5" />
                Admin Console
              </div>
              <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-[var(--admin-text-strong,#11151c)] md:text-4xl">
                Welcome back
              </h1>
              <p className="mt-3 text-sm text-[var(--admin-text-muted,#5d6675)]">
                Sign in to manage products, content, and form submissions.
              </p>
            </div>

            <form
                onSubmit={handleSubmit}
                className="mt-10 rounded-2xl border border-[var(--admin-border,rgba(20,42,77,0.10))] bg-white p-7 shadow-[0_1px_2px_rgba(20,42,77,0.04),0_12px_32px_-20px_rgba(20,42,77,0.18)]"
            >
              <div className="space-y-5">
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-[var(--admin-text-body,#2b3340)]">
                    Email address
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-[var(--admin-text-faint,#8a93a3)]" />
                    <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full rounded-xl border border-[var(--admin-border,rgba(20,42,77,0.10))] bg-white py-3 pl-11 pr-4 text-sm text-[var(--admin-text-strong,#11151c)] placeholder:text-[var(--admin-text-faint,#8a93a3)] transition-colors focus:border-brand-500/50 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="password" className="mb-2 block text-sm font-medium text-[var(--admin-text-body,#2b3340)]">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-[var(--admin-text-faint,#8a93a3)]" />
                    <input
                        id="password"
                        type="password"
                        autoComplete="current-password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full rounded-xl border border-[var(--admin-border,rgba(20,42,77,0.10))] bg-white py-3 pl-11 pr-4 text-sm text-[var(--admin-text-strong,#11151c)] placeholder:text-[var(--admin-text-faint,#8a93a3)] transition-colors focus:border-brand-500/50 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                    />
                  </div>
                </div>

                {error && (
                    <div className="flex items-start gap-2 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700">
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

            <p className="mt-6 text-center text-xs text-[var(--admin-text-muted,#5d6675)]">
              Authorized personnel only. All sessions are logged.
            </p>
          </div>
        </div>
      </div>
  );
}