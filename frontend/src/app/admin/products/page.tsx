'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Circle, Save, Package, ExternalLink, Search } from 'lucide-react';
import { AdminShell, useToken } from '../../../components/AdminShell';
import { api } from '../../../lib/api';
import type { Product } from '../../../lib/types';

export default function AdminProductsPage() {
  const token = useToken();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Product | null>(null);
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved'>('idle');
  const [query, setQuery] = useState('');

  const load = async () => {
    if (!token) return;
    setLoading(true);
    const list = await api.adminListProducts(token).catch(() => []);
    setProducts(list);
    setLoading(false);
  };

  useEffect(() => { void load(); }, [token]);

  const togglePublished = async (p: Product) => {
    if (!token) return;
    const next: 'draft' | 'published' = p.status === 'published' ? 'draft' : 'published';
    await api.adminUpdateProduct(token, p.id, { status: next });
    await load();
    if (editing?.id === p.id) setEditing({ ...editing, status: next });
  };

  const save = async () => {
    if (!editing || !token) return;
    setSaveState('saving');
    await api.adminUpdateProduct(token, editing.id, {
      slug: editing.slug,
      category: editing.category,
      heroImage: editing.heroImage,
      iconKey: editing.iconKey,
      translations: editing.translations,
      seo: editing.seo,
      status: editing.status,
      order: editing.order,
    });
    setSaveState('saved');
    await load();
    setTimeout(() => setSaveState('idle'), 1500);
  };

  const filtered = products.filter((p) => {
    const name = (p.translations.en?.name ?? p.slug).toLowerCase();
    return name.includes(query.toLowerCase()) || p.slug.toLowerCase().includes(query.toLowerCase());
  });

  return (
      <AdminShell title="Products">
        {loading ? (
            <div className="flex items-center gap-3 text-sm text-ink-300">
              <span className="size-4 animate-spin rounded-full border-2 border-brand-400 border-t-transparent" />
              Loading products…
            </div>
        ) : (
            <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
              <div className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.03]">
                <div className="border-b border-white/5 p-4">
                  <div className="flex items-center justify-between px-1 pb-3">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-ink-500">
                  All products
                </span>
                    <span className="rounded-full bg-white/5 px-2 py-0.5 text-xs font-medium text-ink-300">
                  {products.length}
                </span>
                  </div>
                  <div className="relative">
                    <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-500" />
                    <input
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search products…"
                        className="w-full rounded-lg border border-white/10 bg-ink-950/50 py-2 pl-9 pr-3 text-sm text-white placeholder:text-ink-500 focus:border-brand-500/50 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                    />
                  </div>
                </div>
                <ul className="max-h-[64vh] divide-y divide-white/5 overflow-y-auto">
                  {filtered.length === 0 ? (
                      <li className="px-5 py-10 text-center text-sm text-ink-500">No products found.</li>
                  ) : (
                      filtered.map((p) => {
                        const name = p.translations.en?.name ?? p.slug;
                        const isActive = editing?.id === p.id;
                        const published = p.status === 'published';
                        return (
                            <li key={p.id}>
                              <button
                                  onClick={() => setEditing(p)}
                                  className={`relative flex w-full items-center gap-3 px-5 py-4 text-left transition-colors hover:bg-white/[0.04] ${
                                      isActive ? 'bg-brand-500/[0.08]' : ''
                                  }`}
                              >
                                {isActive && (
                                    <span className="absolute left-0 top-1/2 h-7 w-0.5 -translate-y-1/2 rounded-r-full bg-brand-400" />
                                )}
                                <span className="flex size-9 flex-shrink-0 items-center justify-center rounded-lg bg-brand-500/10 text-brand-300 ring-1 ring-brand-500/20">
                          <Package className="size-4" />
                        </span>
                                <div className="min-w-0 flex-1">
                                  <div className="truncate text-sm font-medium text-white">{name}</div>
                                  <div className="mt-0.5 truncate text-xs text-ink-500">{p.slug}</div>
                                </div>
                                <span
                                    className={`flex-shrink-0 ${published ? 'text-emerald-400' : 'text-ink-600'}`}
                                    title={published ? 'Published' : 'Draft'}
                                >
                          {published ? <CheckCircle2 className="size-4" /> : <Circle className="size-4" />}
                        </span>
                              </button>
                            </li>
                        );
                      })
                  )}
                </ul>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03]">
                {!editing ? (
                    <div className="flex flex-col items-center justify-center px-6 py-24 text-center">
                <span className="flex size-12 items-center justify-center rounded-xl bg-brand-500/10 text-brand-300 ring-1 ring-brand-500/20">
                  <Package className="size-6" />
                </span>
                      <p className="mt-4 text-sm font-medium text-ink-200">Select a product to edit</p>
                      <p className="mt-1 text-xs text-ink-500">
                        Choose a product from the list to modify its content and status.
                      </p>
                    </div>
                ) : (
                    <div>
                      <div className="flex items-center justify-between gap-3 border-b border-white/5 px-6 py-5">
                        <div className="min-w-0">
                          <div className="text-[11px] font-semibold uppercase tracking-widest text-ink-500">
                            Editing
                          </div>
                          <h2 className="mt-0.5 truncate font-display text-lg font-semibold text-white">
                            {editing.translations.en?.name ?? editing.slug}
                          </h2>
                        </div>
                        <div className="flex flex-shrink-0 items-center gap-2.5">
                          <Link
                              href={`/en/products/${editing.slug}?preview=true`}
                              target="_blank"
                              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-xs font-medium text-ink-200 transition-colors hover:border-white/25 hover:text-white"
                          >
                            <ExternalLink className="size-3.5" />
                            Preview
                          </Link>
                          <button
                              onClick={() => togglePublished(editing)}
                              className={`rounded-full px-3 py-1.5 text-xs font-semibold ring-1 transition-colors ${
                                  editing.status === 'published'
                                      ? 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/30 hover:bg-emerald-500/20'
                                      : 'bg-white/[0.04] text-ink-300 ring-white/10 hover:bg-white/[0.08]'
                              }`}
                          >
                            {editing.status === 'published' ? 'Published' : 'Draft'}
                          </button>
                          <button
                              onClick={save}
                              disabled={saveState === 'saving'}
                              className="inline-flex items-center gap-1.5 rounded-full bg-brand-500 px-4 py-1.5 text-xs font-semibold text-white shadow-glow-brand transition-colors hover:bg-brand-400 disabled:opacity-50"
                          >
                            <Save className="size-3.5" />
                            {saveState === 'saving' ? 'Saving…' : saveState === 'saved' ? 'Saved!' : 'Save'}
                          </button>
                        </div>
                      </div>

                      <div className="space-y-5 p-6">
                        <div className="grid gap-5 sm:grid-cols-3">
                          <Field label="Slug" value={editing.slug} onChange={(v) => setEditing({ ...editing, slug: v })} />
                          <Field label="Category" value={editing.category} onChange={(v) => setEditing({ ...editing, category: v })} />
                          <Field label="Icon key" value={editing.iconKey} onChange={(v) => setEditing({ ...editing, iconKey: v })} />
                        </div>
                        <p className="-mt-2 text-[11px] text-ink-500">
                          Icon key options: shield · server · pipeline · database · mask · log
                        </p>

                        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
                          <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-brand-300">
                            English
                          </h3>
                          <div className="space-y-4">
                            <Field
                                label="Name"
                                value={editing.translations.en?.name ?? ''}
                                onChange={(v) => setEditing({
                                  ...editing,
                                  translations: { ...editing.translations, en: { ...(editing.translations.en ?? { name: '', tagline: '', shortDescription: '', features: [] }), name: v } },
                                })}
                            />
                            <Field
                                label="Tagline"
                                value={editing.translations.en?.tagline ?? ''}
                                onChange={(v) => setEditing({
                                  ...editing,
                                  translations: { ...editing.translations, en: { ...(editing.translations.en ?? { name: '', tagline: '', shortDescription: '', features: [] }), tagline: v } },
                                })}
                            />
                            <Field
                                label="Short description"
                                value={editing.translations.en?.shortDescription ?? ''}
                                multiline
                                onChange={(v) => setEditing({
                                  ...editing,
                                  translations: { ...editing.translations, en: { ...(editing.translations.en ?? { name: '', tagline: '', shortDescription: '', features: [] }), shortDescription: v } },
                                })}
                            />
                            <Field
                                label="Features (one per line)"
                                value={(editing.translations.en?.features ?? []).join('\n')}
                                multiline
                                onChange={(v) => setEditing({
                                  ...editing,
                                  translations: { ...editing.translations, en: { ...(editing.translations.en ?? { name: '', tagline: '', shortDescription: '', features: [] }), features: v.split('\n').filter(Boolean) } },
                                })}
                            />
                          </div>
                        </div>

                        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
                          <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-brand-300">
                            Türkçe
                          </h3>
                          <div className="space-y-4">
                            <Field
                                label="İsim"
                                value={editing.translations.tr?.name ?? ''}
                                onChange={(v) => setEditing({
                                  ...editing,
                                  translations: { ...editing.translations, tr: { ...(editing.translations.tr ?? { name: '', tagline: '', shortDescription: '', features: [] }), name: v } },
                                })}
                            />
                            <Field
                                label="Kısa açıklama"
                                value={editing.translations.tr?.shortDescription ?? ''}
                                multiline
                                onChange={(v) => setEditing({
                                  ...editing,
                                  translations: { ...editing.translations, tr: { ...(editing.translations.tr ?? { name: '', tagline: '', shortDescription: '', features: [] }), shortDescription: v } },
                                })}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                )}
              </div>
            </div>
        )}
      </AdminShell>
  );
}

function Field({
                 label,
                 value,
                 onChange,
                 multiline,
               }: { label: string; value: string; onChange: (v: string) => void; multiline?: boolean }) {
  return (
      <div>
        <label className="block text-xs font-medium uppercase tracking-wider text-ink-400">{label}</label>
        {multiline ? (
            <textarea
                rows={4}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="mt-2 w-full rounded-xl border border-white/10 bg-ink-950/50 px-4 py-2.5 text-sm text-white transition-colors focus:border-brand-500/50 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
            />
        ) : (
            <input
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="mt-2 h-10 w-full rounded-xl border border-white/10 bg-ink-950/50 px-4 text-sm text-white transition-colors focus:border-brand-500/50 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
            />
        )}
      </div>
  );
}