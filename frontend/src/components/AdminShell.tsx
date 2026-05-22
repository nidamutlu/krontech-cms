'use client';

import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';
import {
  LayoutDashboard,
  Package,
  FileText,
  Layers,
  Inbox,
  Repeat,
  ScrollText,
  Image as ImageIcon,
  LogOut,
  ExternalLink,
} from 'lucide-react';
import clsx from 'clsx';
import { KronLogo } from './KronLogo';

interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: string;
}

export function AdminShell({ children, title }: { children: ReactNode; title: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<AdminUser | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem('kron_user');
    const token = localStorage.getItem('kron_token');
    if (!token || !raw) {
      router.replace('/admin/login');
      return;
    }
    try {
      setUser(JSON.parse(raw) as AdminUser);
    } catch {
      router.replace('/admin/login');
      return;
    }
    setReady(true);
  }, [router]);

  const logout = () => {
    localStorage.removeItem('kron_token');
    localStorage.removeItem('kron_user');
    document.cookie = 'kron_token=; path=/; max-age=0';
    router.replace('/admin/login');
  };

  const links = [
    { href: '/admin', label: 'Dashboard', icon: <LayoutDashboard className="size-4" /> },
    { href: '/admin/products', label: 'Products', icon: <Package className="size-4" /> },
    { href: '/admin/posts', label: 'Blog Posts', icon: <FileText className="size-4" /> },
    { href: '/admin/pages', label: 'Pages', icon: <Layers className="size-4" /> },
    { href: '/admin/media', label: 'Media', icon: <ImageIcon className="size-4" /> },
    { href: '/admin/forms', label: 'Form Submissions', icon: <Inbox className="size-4" /> },
    { href: '/admin/redirects', label: 'Redirects', icon: <Repeat className="size-4" /> },
    { href: '/admin/audit', label: 'Audit Log', icon: <ScrollText className="size-4" /> },
  ];

  const initials =
      user?.name
          ?.split(' ')
          .map((p) => p[0])
          .slice(0, 2)
          .join('')
          .toUpperCase() ?? 'KR';

  if (!ready) {
    return (
        <div className="flex min-h-screen items-center justify-center bg-[var(--admin-page,#f5f7fa)] text-[var(--admin-text-muted,#5d6675)]">
          <div className="size-8 animate-spin rounded-full border-2 border-brand-500 border-t-transparent" />
        </div>
    );
  }

  return (
      <div className="flex min-h-screen">
        <aside className="hidden w-64 flex-shrink-0 border-r border-[var(--admin-border-faint,rgba(20,42,77,0.06))] bg-white md:flex md:flex-col">
          <div className="flex h-20 items-center border-b border-white/5 px-6">
            <Link href="/admin" aria-label="Kron CMS">
              <KronLogo size="sm" />
            </Link>
          </div>

          <div className="px-4 pb-2 pt-5">
          <span className="px-3 text-[11px] font-semibold uppercase tracking-widest text-ink-500">
            Manage
          </span>
          </div>

          <nav className="flex-1 space-y-1 px-4">
            {links.map((l) => {
              const active = l.href === '/admin' ? pathname === l.href : pathname.startsWith(l.href);
              return (
                  <Link
                      key={l.href}
                      href={l.href}
                      className={clsx(
                          'group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all',
                          active
                              ? 'bg-gradient-to-r from-brand-500/15 to-brand-500/[0.04] text-white'
                              : 'text-ink-300 hover:bg-white/5 hover:text-white',
                      )}
                  >
                    {active && (
                        <span className="absolute left-0 top-1/2 h-6 w-0.5 -translate-y-1/2 rounded-r-full bg-brand-400" />
                    )}
                    <span className={clsx('transition-colors', active ? 'text-brand-300' : 'text-ink-400 group-hover:text-ink-200')}>
                  {l.icon}
                </span>
                    {l.label}
                  </Link>
              );
            })}
          </nav>

          <div className="border-t border-white/5 p-4">
            <Link
                href="/"
                target="_blank"
                className="mb-4 flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-ink-400 transition-colors hover:bg-white/5 hover:text-white"
            >
              <ExternalLink className="size-3.5" />
              Visit public site
            </Link>

            <div className="rounded-xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-4">
              <div className="flex items-center gap-3">
              <span className="flex size-9 flex-shrink-0 items-center justify-center rounded-full bg-brand-500/15 text-xs font-bold text-brand-200 ring-1 ring-brand-500/20">
                {initials}
              </span>
                <div className="min-w-0">
                  <div className="truncate text-sm font-medium text-white">{user?.name}</div>
                  <div className="truncate text-[11px] text-ink-400">{user?.email}</div>
                </div>
              </div>
              <div className="mt-3 inline-flex rounded-full bg-brand-500/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-brand-300 ring-1 ring-brand-500/20">
                {user?.role}
              </div>
              <button
                  onClick={logout}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs font-medium text-ink-200 transition-colors hover:border-red-500/30 hover:bg-red-500/10 hover:text-red-200"
              >
                <LogOut className="size-3.5" />
                Sign out
              </button>
            </div>
          </div>
        </aside>

        <div className="flex flex-1 flex-col">
          <header className="sticky top-0 z-10 border-b border-[var(--admin-border-faint,rgba(20,42,77,0.06))] bg-white/80 backdrop-blur-xl">
            <div className="flex h-20 items-center justify-between px-6 lg:px-10">
              <div>
                <div className="text-[11px] font-medium uppercase tracking-widest text-ink-500">
                  Admin Console
                </div>
                <h1 className="mt-0.5 font-display text-2xl font-bold tracking-tight text-white">
                  {title}
                </h1>
              </div>
              <Link
                  href="/"
                  target="_blank"
                  className="hidden items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs font-medium text-ink-200 transition-colors hover:border-white/25 hover:text-white sm:flex"
              >
                <ExternalLink className="size-3.5" />
                View site
              </Link>
            </div>
          </header>
          <main className="flex-1 px-6 py-8 lg:px-10">{children}</main>
        </div>
      </div>
  );
}

export function useToken(): string {
  if (typeof window === 'undefined') return '';
  return localStorage.getItem('kron_token') ?? '';
}