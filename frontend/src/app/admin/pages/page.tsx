'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Circle, Save, Layers, ExternalLink, Search, AlertCircle, History, RotateCcw } from 'lucide-react';
import { AdminShell, useToken } from '../../../components/AdminShell';
import { PageBlockEditor } from '../../../components/admin/PageBlockEditor';
import { api } from '../../../lib/api';
import type { ContentBlock, Page, PageTranslation, PageVersion } from '../../../lib/types';

interface LocaleEdit {
  title: string;
  description: string;
  blocks: ContentBlock[];
}

const EMPTY_LOCALE: LocaleEdit = { title: '', description: '', blocks: [] };

function toLocaleEdit(tr: PageTranslation | undefined): LocaleEdit {
  if (!tr) return { ...EMPTY_LOCALE, blocks: [] };
  return {
    title: tr.title ?? '',
    description: tr.description ?? '',
    blocks: Array.isArray(tr.blocks) ? tr.blocks : [],
  };
}

export default function AdminPagesPage() {
  const token = useToken();
  const [pages, setPages] = useState<Page[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Page | null>(null);
  const [en, setEn] = useState<LocaleEdit>(EMPTY_LOCALE);
  const [tr, setTr] = useState<LocaleEdit>(EMPTY_LOCALE);
  const [seoText, setSeoText] = useState('');
  const [error, setError] = useState('');
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved'>('idle');
  const [query, setQuery] = useState('');
  const [versions, setVersions] = useState<PageVersion[]>([]);
  const [restoring, setRestoring] = useState<string | null>(null);

  const loadVersions = async (pageId: string) => {
    if (!token) return;
    setVersions(
        await api.adminListPageVersions(token, pageId).catch(() => []),
    );
  };

  const restoreVersion = async (versionId: string) => {
    if (!token || !editing) return;
    setRestoring(versionId);
    try {
      const updated = await api.adminRestorePageVersion(
          token,
          editing.id,
          versionId,
      );
      setEditing(updated);
      setEn(toLocaleEdit(updated.translations.en));
      setTr(toLocaleEdit(updated.translations.tr));
      setSeoText(JSON.stringify(updated.seo, null, 2));
      await load();
      await loadVersions(editing.id);
    } catch {
      setError('Restore failed.');
    } finally {
      setRestoring(null);
    }
  };

  const load = async () => {
    if (!token) return;
    setLoading(true);
    const list = await api.adminListPages(token).catch(() => []);
    setPages(list);
    setLoading(false);
  };

  useEffect(() => { void load(); }, [token]);

  useEffect(() => {
    if (editing) {
      setEn(toLocaleEdit(editing.translations.en));
      setTr(toLocaleEdit(editing.translations.tr));
      setSeoText(JSON.stringify(editing.seo, null, 2));
      setError('');
    }
  }, [editing]);

  const togglePublished = async (p: Page) => {
    if (!token) return;
    const next: 'draft' | 'published' = p.status === 'published' ? 'draft' : 'published';
    await api.adminUpdatePage(token, p.id, { status: next });
    await load();
    if (editing?.id === p.id) setEditing({ ...editing, status: next });
  };

  const buildTranslations = (): Page['translations'] => {
    const out: Page['translations'] = {};
    const enHasContent = en.title || en.description || en.blocks.length > 0;
    const trHasContent = tr.title || tr.description || tr.blocks.length > 0;
    if (enHasContent) {
      out.en = { title: en.title, description: en.description, blocks: en.blocks };
    }
    if (trHasContent) {
      out.tr = { title: tr.title, description: tr.description, blocks: tr.blocks };
    }
    return out;
  };

  const save = async () => {
    if (!editing || !token) return;
    let seo: Page['seo'];
    try {
      seo = JSON.parse(seoText) as Page['seo'];
    } catch {
      setError('SEO JSON is invalid — please fix syntax before saving.');
      setSaveState('idle');
      return;
    }
    setError('');
    setSaveState('saving');
    try {
      await api.adminUpdatePage(token, editing.id, {
        slug: editing.slug,
        translations: buildTranslations(),
        seo,
        status: editing.status,
        scheduledAt: editing.scheduledAt,
      });
      setSaveState('saved');
      await load();
      setTimeout(() => setSaveState('idle'), 1500);
    } catch (e) {
      setError((e as Error).message || 'Save failed.');
      setSaveState('idle');
    }
  };

  const filtered = pages.filter((p) => {
    const title = (p.translations.en?.title ?? p.slug).toLowerCase();
    return title.includes(query.toLowerCase()) || p.slug.toLowerCase().includes(query.toLowerCase());
  });

  return (
      <AdminShell title="Pages">
        {loading ? (
            <div className="flex items-center gap-3 text-sm text-ink-300">
              <span className="size-4 animate-spin rounded-full border-2 border-brand-400 border-t-transparent" />
              Loading pages…
            </div>
        ) : (
            <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
              <div className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.03]">
                <div className="border-b border-white/5 p-4">
                  <div className="flex items-center justify-between px-1 pb-3">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-ink-500">
                  All pages
                </span>
                    <span className="rounded-full bg-white/5 px-2 py-0.5 text-xs font-medium text-ink-300">
                  {pages.length}
                </span>
                  </div>
                  <div className="relative">
                    <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-500" />
                    <input
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search pages…"
                        className="w-full rounded-lg border border-white/10 bg-ink-950/50 py-2 pl-9 pr-3 text-sm text-white placeholder:text-ink-500 focus:border-brand-500/50 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                    />
                  </div>
                </div>
                <ul className="max-h-[64vh] divide-y divide-white/5 overflow-y-auto">
                  {filtered.length === 0 ? (
                      <li className="px-5 py-10 text-center text-sm text-ink-500">No pages found.</li>
                  ) : (
                      filtered.map((p) => {
                        const title = p.translations.en?.title ?? p.slug;
                        const isActive = editing?.id === p.id;
                        const published = p.status === 'published';
                        return (
                            <li key={p.id}>
                              <button
                                  onClick={() => {
                                    setEditing(p);
                                    void loadVersions(p.id);
                                  }}
                                  className={`relative flex w-full items-center gap-3 px-5 py-4 text-left transition-colors hover:bg-white/[0.04] ${
                                      isActive ? 'bg-brand-500/[0.08]' : ''
                                  }`}
                              >
                                {isActive && (
                                    <span className="absolute left-0 top-1/2 h-7 w-0.5 -translate-y-1/2 rounded-r-full bg-brand-400" />
                                )}
                                <span className="flex size-9 flex-shrink-0 items-center justify-center rounded-lg bg-brand-500/10 text-brand-300 ring-1 ring-brand-500/20">
                          <Layers className="size-4" />
                        </span>
                                <div className="min-w-0 flex-1">
                                  <div className="truncate text-sm font-medium text-white">{title}</div>
                                  <div className="mt-0.5 truncate text-xs text-ink-500">/pages/{p.slug}</div>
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
                  <Layers className="size-6" />
                </span>
                      <p className="mt-4 text-sm font-medium text-ink-200">Select a page to edit</p>
                      <p className="mt-1 text-xs text-ink-500">
                        Choose a page from the list to modify its blocks and SEO metadata.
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
                            {editing.translations.en?.title ?? editing.slug}
                          </h2>
                        </div>
                        <div className="flex flex-shrink-0 items-center gap-2.5">
                          <Link
                              href={`/en/pages/${editing.slug}?preview=true`}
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
                        <Field label="Slug" value={editing.slug} onChange={(v) => setEditing({ ...editing, slug: v })} />

                        <div className="grid gap-4 sm:grid-cols-2">
                          <div>
                            <label className="block text-xs font-medium uppercase tracking-wider text-ink-400">
                              Schedule publish (optional)
                            </label>
                            <input
                                type="datetime-local"
                                value={
                                  editing.scheduledAt
                                      ? new Date(editing.scheduledAt)
                                          .toISOString()
                                          .slice(0, 16)
                                      : ''
                                }
                                onChange={(e) =>
                                    setEditing({
                                      ...editing,
                                      scheduledAt: e.target.value
                                          ? new Date(e.target.value).toISOString()
                                          : null,
                                    })
                                }
                                className="mt-2 h-11 w-full rounded-xl border border-white/10 bg-ink-950/60 px-4 text-sm text-white focus:border-brand-500/50 focus:outline-none"
                            />
                            <p className="mt-1.5 text-[11px] text-ink-500">
                              A draft with a past/future time is auto-published
                              by the scheduler.
                            </p>
                          </div>
                          <div className="flex items-end">
                            <a
                                href={`/en/pages/${editing.slug}?preview=true`}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/10 px-4 text-sm font-medium text-brand-300 transition-colors hover:border-brand-500/30 hover:bg-brand-500/[0.06]"
                            >
                              <ExternalLink className="size-4" />
                              Open preview link
                            </a>
                          </div>
                        </div>

                        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                          <div className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-ink-400">
                            <History className="size-4 text-brand-300" />
                            Version history
                            <span className="text-ink-500">
                              (current v{editing.version})
                            </span>
                          </div>
                          {versions.length === 0 ? (
                              <p className="text-xs text-ink-500">
                                No previous versions yet. Each save creates a
                                snapshot.
                              </p>
                          ) : (
                              <ul className="max-h-44 space-y-1.5 overflow-y-auto">
                                {versions.map((v) => (
                                    <li
                                        key={v.id}
                                        className="flex items-center justify-between gap-3 rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2 text-xs"
                                    >
                                  <span className="text-ink-200">
                                    v{v.version}
                                    <span className="ml-2 text-ink-500">
                                      {new Date(
                                          v.createdAt,
                                      ).toLocaleString()}{' '}
                                      · {v.editedBy}
                                    </span>
                                  </span>
                                      <button
                                          onClick={() => restoreVersion(v.id)}
                                          disabled={restoring === v.id}
                                          className="inline-flex items-center gap-1.5 rounded-md border border-white/10 px-2.5 py-1 font-medium text-brand-300 transition-colors hover:border-brand-500/40 hover:bg-brand-500/[0.08] disabled:opacity-50"
                                      >
                                        <RotateCcw className="size-3" />
                                        {restoring === v.id
                                            ? 'Restoring…'
                                            : 'Restore'}
                                      </button>
                                    </li>
                                ))}
                              </ul>
                          )}
                        </div>

                        <div className="space-y-4">
                          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
                            <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-brand-300">
                              English
                            </h3>
                            <div className="space-y-3">
                              <div>
                                <label className="block text-[11px] font-medium uppercase tracking-wider text-ink-400">
                                  Page title
                                </label>
                                <input
                                    value={en.title}
                                    onChange={(e) => setEn({ ...en, title: e.target.value })}
                                    className="mt-1.5 h-10 w-full rounded-lg border border-white/10 bg-ink-950/60 px-3 text-sm text-white transition-colors focus:border-brand-500/50 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                                />
                              </div>
                              <div>
                                <label className="block text-[11px] font-medium uppercase tracking-wider text-ink-400">
                                  Description
                                </label>
                                <textarea
                                    rows={2}
                                    value={en.description}
                                    onChange={(e) => setEn({ ...en, description: e.target.value })}
                                    className="mt-1.5 w-full rounded-lg border border-white/10 bg-ink-950/60 px-3 py-2 text-sm text-white transition-colors focus:border-brand-500/50 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                                />
                              </div>
                            </div>
                          </div>
                          <PageBlockEditor
                              blocks={en.blocks}
                              onChange={(blocks) => setEn({ ...en, blocks })}
                              localeLabel="EN"
                          />
                        </div>

                        <div className="space-y-4">
                          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
                            <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-brand-300">
                              Türkçe
                            </h3>
                            <div className="space-y-3">
                              <div>
                                <label className="block text-[11px] font-medium uppercase tracking-wider text-ink-400">
                                  Sayfa başlığı
                                </label>
                                <input
                                    value={tr.title}
                                    onChange={(e) => setTr({ ...tr, title: e.target.value })}
                                    className="mt-1.5 h-10 w-full rounded-lg border border-white/10 bg-ink-950/60 px-3 text-sm text-white transition-colors focus:border-brand-500/50 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                                />
                              </div>
                              <div>
                                <label className="block text-[11px] font-medium uppercase tracking-wider text-ink-400">
                                  Açıklama
                                </label>
                                <textarea
                                    rows={2}
                                    value={tr.description}
                                    onChange={(e) => setTr({ ...tr, description: e.target.value })}
                                    className="mt-1.5 w-full rounded-lg border border-white/10 bg-ink-950/60 px-3 py-2 text-sm text-white transition-colors focus:border-brand-500/50 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                                />
                              </div>
                            </div>
                          </div>
                          <PageBlockEditor
                              blocks={tr.blocks}
                              onChange={(blocks) => setTr({ ...tr, blocks })}
                              localeLabel="TR"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-medium uppercase tracking-wider text-ink-400">
                            SEO (JSON) — keys: <code className="text-brand-300">en</code>,{' '}
                            <code className="text-brand-300">tr</code>
                          </label>
                          <textarea
                              rows={8}
                              value={seoText}
                              onChange={(e) => setSeoText(e.target.value)}
                              spellCheck={false}
                              className="mt-2 w-full rounded-xl border border-white/10 bg-ink-950/60 px-4 py-3 font-mono text-xs leading-relaxed text-white transition-colors focus:border-brand-500/50 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                          />
                        </div>

                        {error && (
                            <div className="flex items-start gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                              <AlertCircle className="mt-0.5 size-4 flex-shrink-0" />
                              <span>{error}</span>
                            </div>
                        )}
                      </div>
                    </div>
                )}
              </div>
            </div>
        )}
      </AdminShell>
  );
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
      <div>
        <label className="block text-xs font-medium uppercase tracking-wider text-ink-400">{label}</label>
        <input
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="mt-2 h-10 w-full rounded-xl border border-white/10 bg-ink-950/50 px-4 text-sm text-white transition-colors focus:border-brand-500/50 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
        />
      </div>
  );
}