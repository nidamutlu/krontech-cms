'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Package, FileText, Layers, Inbox, ArrowUpRight, Plus } from 'lucide-react';
import { AdminShell, useToken } from '../../components/AdminShell';
import { api } from '../../lib/api';

interface Counts {
  products: number;
  posts: number;
  pages: number;
  submissions: number;
}

export default function AdminDashboardPage() {
  const token = useToken();
  const [counts, setCounts] = useState<Counts>({ products: 0, posts: 0, pages: 0, submissions: 0 });
  const [recent, setRecent] = useState<{ name: string; email: string; createdAt: string; formType: string }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) return;
    Promise.all([
      api.adminListProducts(token).catch(() => []),
      api.adminListPosts(token).catch(() => []),
      api.adminListPages(token).catch(() => []),
      api.adminListSubmissions(token).catch(() => []),
    ]).then(([products, posts, pages, submissions]) => {
      setCounts({
        products: products.length,
        posts: posts.length,
        pages: pages.length,
        submissions: submissions.length,
      });
      setRecent(submissions.slice(0, 5));
      setLoading(false);
    });
  }, [token]);

  const cards = [
    { label: 'Products', value: counts.products, href: '/admin/products', icon: <Package className="size-5" /> },
    { label: 'Blog posts', value: counts.posts, href: '/admin/posts', icon: <FileText className="size-5" /> },
    { label: 'Pages', value: counts.pages, href: '/admin/pages', icon: <Layers className="size-5" /> },
    { label: 'Submissions', value: counts.submissions, href: '/admin/forms', icon: <Inbox className="size-5" /> },
  ];

  const quickActions = [
    { label: 'New product', href: '/admin/products' },
    { label: 'New blog post', href: '/admin/posts' },
    { label: 'Edit pages', href: '/admin/pages' },
  ];

  return (
      <AdminShell title="Dashboard">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => (
              <Link
                  key={c.label}
                  href={c.href}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-6 transition-all hover:border-brand-500/30 hover:from-brand-500/[0.06]"
              >
                <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-brand-400/50 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="flex items-start justify-between">
                  <div className="inline-flex size-11 items-center justify-center rounded-xl bg-brand-500/10 text-brand-300 ring-1 ring-brand-500/20 transition-all group-hover:scale-105 group-hover:bg-brand-500/15">
                    {c.icon}
                  </div>
                  <ArrowUpRight className="size-4 text-ink-500 transition-all group-hover:rotate-12 group-hover:text-brand-300" />
                </div>
                <div className="mt-6 font-display text-5xl font-bold tracking-tight text-white">
                  {loading ? <span className="text-ink-700">—</span> : c.value}
                </div>
                <div className="mt-1.5 text-sm font-medium text-ink-300">{c.label}</div>
              </Link>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 lg:col-span-2">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-widest text-ink-500">
                  Inbox
                </div>
                <h2 className="mt-1 font-display text-lg font-semibold text-white">
                  Recent form submissions
                </h2>
              </div>
              <Link
                  href="/admin/forms"
                  className="inline-flex items-center gap-1 text-xs font-medium text-brand-300 transition-colors hover:text-brand-200"
              >
                View all
                <ArrowUpRight className="size-3.5" />
              </Link>
            </div>

            <div className="mt-5">
              {recent.length === 0 ? (
                  <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-white/10 py-12 text-center">
                    <Inbox className="size-8 text-ink-600" />
                    <p className="mt-3 text-sm font-medium text-ink-300">No submissions yet</p>
                    <p className="mt-1 text-xs text-ink-500">
                      Form submissions from the public site will appear here.
                    </p>
                  </div>
              ) : (
                  <div className="divide-y divide-white/5">
                    {recent.map((s, i) => {
                      const initials = s.name
                          .split(' ')
                          .map((p) => p[0])
                          .slice(0, 2)
                          .join('')
                          .toUpperCase();
                      return (
                          <div key={i} className="flex items-center justify-between gap-4 py-3.5">
                            <div className="flex min-w-0 items-center gap-3">
                        <span className="flex size-9 flex-shrink-0 items-center justify-center rounded-full bg-brand-500/15 text-xs font-bold text-brand-200 ring-1 ring-brand-500/20">
                          {initials}
                        </span>
                              <div className="min-w-0">
                                <div className="truncate text-sm font-medium text-white">{s.name}</div>
                                <div className="truncate text-xs text-ink-400">{s.email}</div>
                              </div>
                            </div>
                            <div className="flex flex-shrink-0 items-center gap-3">
                        <span className="rounded-full bg-brand-500/10 px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider text-brand-300 ring-1 ring-brand-500/20">
                          {s.formType}
                        </span>
                              <span className="hidden text-xs text-ink-400 sm:block">
                          {new Date(s.createdAt).toLocaleDateString()}
                        </span>
                            </div>
                          </div>
                      );
                    })}
                  </div>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-brand-500/[0.08] to-transparent p-6">
              <h2 className="font-display text-lg font-semibold text-white">Welcome back 👋</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-300">
                Manage products, blog posts, and dynamic pages from the sidebar. Set a record's
                status to <strong className="font-semibold text-white">Published</strong> to make it
                live. Changes are cached briefly before appearing on the public site.
              </p>
              <Link
                  href="/"
                  target="_blank"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-brand-300 transition-colors hover:text-brand-200"
              >
                Open public site
                <ArrowUpRight className="size-4" />
              </Link>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <div className="text-[11px] font-semibold uppercase tracking-widest text-ink-500">
                Quick actions
              </div>
              <div className="mt-4 space-y-2">
                {quickActions.map((a) => (
                    <Link
                        key={a.label}
                        href={a.href}
                        className="group flex items-center justify-between rounded-xl border border-white/10 px-4 py-3 text-sm font-medium text-ink-200 transition-all hover:border-brand-500/30 hover:bg-brand-500/[0.06] hover:text-white"
                    >
                  <span className="flex items-center gap-2.5">
                    <Plus className="size-4 text-ink-500 transition-colors group-hover:text-brand-300" />
                    {a.label}
                  </span>
                      <ArrowUpRight className="size-4 text-ink-600 transition-all group-hover:translate-x-0.5 group-hover:text-brand-300" />
                    </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </AdminShell>
  );
}