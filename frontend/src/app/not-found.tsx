import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="relative isolate flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[var(--surface-page)] px-6 text-center">
      <div className="absolute inset-0 -z-10 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />
      <div className="absolute inset-0 -z-10 bg-radial-fade" />
      <div className="absolute left-1/2 top-1/2 -z-10 h-[400px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-500/15 blur-[140px]" />

      <div className="eyebrow">
        <span className="size-1.5 rounded-full bg-brand-400" />
        <span>Error 404</span>
      </div>
      <div className="mt-7 font-display text-8xl font-bold tracking-tight gradient-text-electric md:text-9xl">
        404
      </div>
      <h1 className="mt-4 font-display text-2xl font-semibold text-[var(--text-strong)] md:text-3xl">Page not found</h1>
      <p className="mt-3 max-w-md text-sm text-[var(--text-muted)]">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/en"
        className="btn-beam group relative mt-10 inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-brand-400 to-brand-500 px-7 py-3.5 text-sm font-semibold text-ink-950 shadow-glow-brand ring-1 ring-inset ring-white/30 transition-all hover:from-brand-300 hover:to-brand-400"
      >
        <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
        Back to home
      </Link>
    </div>
  );
}
