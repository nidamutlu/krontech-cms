'use client';

import { useEffect, useState } from 'react';
import { Mail, Building, Phone, Globe, MessageSquare, Inbox, Download, Trash2 } from 'lucide-react';
import { AdminShell, useToken } from '../../../components/AdminShell';
import { api } from '../../../lib/api';
import type { FormSubmission } from '../../../lib/types';

type StatusFilter = 'all' | 'new' | 'read' | 'handled';

export default function AdminFormsPage() {
  const token = useToken();
  const [submissions, setSubmissions] = useState<FormSubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<StatusFilter>('all');
  const [active, setActive] = useState<FormSubmission | null>(null);
  const [deleting, setDeleting] = useState(false);

  const load = async () => {
    if (!token) return;
    setLoading(true);
    const list = await api.adminListSubmissions(token).catch(() => []);
    setSubmissions(list);
    setLoading(false);
  };

  useEffect(() => { void load(); }, [token]);

  const setStatus = async (id: string, status: FormSubmission['status']) => {
    if (!token) return;
    await api.adminUpdateSubmission(token, id, status);
    await load();
    setActive((prev) => (prev?.id === id ? { ...prev, status } : prev));
  };

  const remove = async (id: string) => {
    if (!token) return;
    if (!window.confirm('Delete this submission permanently? This cannot be undone.')) return;
    setDeleting(true);
    try {
      await api.adminDeleteSubmission(token, id);
      setActive(null);
      await load();
    } catch {
      window.alert('Could not delete the submission. Please try again.');
    } finally {
      setDeleting(false);
    }
  };

  const exportCsv = () => {
    const rows = [
      ['id', 'formType', 'name', 'email', 'company', 'phone', 'message', 'kvkkConsent', 'marketingConsent', 'locale', 'status', 'createdAt'],
      ...submissions.map((s) => [
        s.id, s.formType, s.name, s.email, s.company, s.phone,
        (s.message ?? '').replace(/\n/g, ' '),
        String(s.kvkkConsent), String(s.marketingConsent), s.locale, s.status, s.createdAt,
      ]),
    ];
    const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `kron-submissions-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const filtered = submissions.filter((s) => filter === 'all' || s.status === filter);

  const statusBadge = (status: FormSubmission['status']) => {
    if (status === 'new') return 'bg-brand-500/15 text-brand-300 ring-brand-500/30';
    if (status === 'read') return 'bg-amber-500/15 text-amber-300 ring-amber-500/30';
    return 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/30';
  };

  return (
      <AdminShell title="Form Submissions">
        {loading ? (
            <div className="flex items-center gap-3 text-sm text-ink-300">
              <span className="size-4 animate-spin rounded-full border-2 border-brand-400 border-t-transparent" />
              Loading submissions…
            </div>
        ) : (
            <>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  {(['all', 'new', 'read', 'handled'] as StatusFilter[]).map((f) => {
                    const count = f === 'all' ? submissions.length : submissions.filter((s) => s.status === f).length;
                    return (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize transition-colors ${
                                filter === f
                                    ? 'bg-brand-500/15 text-brand-200 ring-1 ring-brand-500/30'
                                    : 'border border-white/10 text-ink-300 hover:bg-white/5 hover:text-white'
                            }`}
                        >
                          {f}
                          <span className="ml-1.5 text-ink-500">{count}</span>
                        </button>
                    );
                  })}
                </div>
                <button
                    onClick={exportCsv}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-4 py-1.5 text-xs font-medium text-ink-200 transition-colors hover:border-white/25 hover:text-white"
                >
                  <Download className="size-3.5" />
                  Export CSV
                </button>
              </div>

              <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
                <div className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.03]">
                  <div className="flex items-center justify-between border-b border-white/5 px-5 py-4">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-ink-500">
                  {filter === 'all' ? 'All submissions' : `${filter} submissions`}
                </span>
                    <span className="rounded-full bg-white/5 px-2 py-0.5 text-xs font-medium text-ink-300">
                  {filtered.length}
                </span>
                  </div>
                  <ul className="max-h-[64vh] divide-y divide-white/5 overflow-y-auto">
                    {filtered.length === 0 ? (
                        <li className="flex flex-col items-center justify-center px-5 py-16 text-center">
                          <Inbox className="size-8 text-ink-600" />
                          <p className="mt-3 text-sm font-medium text-ink-300">No submissions</p>
                          <p className="mt-1 text-xs text-ink-500">
                            {filter === 'all'
                                ? 'Form submissions will appear here.'
                                : `No ${filter} submissions.`}
                          </p>
                        </li>
                    ) : (
                        filtered.map((s) => {
                          const isActive = active?.id === s.id;
                          return (
                              <li key={s.id}>
                                <button
                                    onClick={() => {
                                      setActive(s);
                                      if (s.status === 'new') void setStatus(s.id, 'read');
                                    }}
                                    className={`relative flex w-full items-start gap-3 px-5 py-4 text-left transition-colors hover:bg-white/[0.04] ${
                                        isActive ? 'bg-brand-500/[0.08]' : ''
                                    }`}
                                >
                                  {isActive && (
                                      <span className="absolute left-0 top-1/2 h-7 w-0.5 -translate-y-1/2 rounded-r-full bg-brand-400" />
                                  )}
                                  <span className="mt-0.5 flex size-9 flex-shrink-0 items-center justify-center rounded-full bg-brand-500/15 text-xs font-bold text-brand-200 ring-1 ring-brand-500/20">
                            {s.name.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase()}
                          </span>
                                  <div className="min-w-0 flex-1">
                                    <div className="flex items-center gap-2">
                                      {s.status === 'new' && (
                                          <span className="size-2 flex-shrink-0 rounded-full bg-brand-400 ring-2 ring-brand-400/30" />
                                      )}
                                      <span className="truncate text-sm font-medium text-white">{s.name}</span>
                                    </div>
                                    <div className="mt-0.5 truncate text-xs text-ink-500">{s.email}</div>
                                    <div className="mt-1.5 flex items-center gap-2">
                              <span className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-ink-300">
                                {s.formType}
                              </span>
                                      <span className="text-[10px] text-ink-600">
                                {new Date(s.createdAt).toLocaleDateString()}
                              </span>
                                    </div>
                                  </div>
                                </button>
                              </li>
                          );
                        })
                    )}
                  </ul>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.03]">
                  {!active ? (
                      <div className="flex flex-col items-center justify-center px-6 py-24 text-center">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-brand-500/10 text-brand-300 ring-1 ring-brand-500/20">
                    <Inbox className="size-6" />
                  </span>
                        <p className="mt-4 text-sm font-medium text-ink-200">Select a submission</p>
                        <p className="mt-1 text-xs text-ink-500">
                          Choose a submission from the list to view full details.
                        </p>
                      </div>
                  ) : (
                      <div>
                        <div className="flex items-start justify-between gap-4 border-b border-white/5 px-6 py-5">
                          <div className="min-w-0">
                            <div className="text-[11px] font-semibold uppercase tracking-widest text-ink-500">
                              Submission
                            </div>
                            <h2 className="mt-0.5 truncate font-display text-xl font-semibold text-white">
                              {active.name}
                            </h2>
                            <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-ink-400">
                              <span>{new Date(active.createdAt).toLocaleString()}</span>
                              <span className="rounded-full bg-white/5 px-2 py-0.5 uppercase tracking-wider text-ink-300">
                          {active.formType}
                        </span>
                              <span className={`rounded-full px-2 py-0.5 font-medium uppercase tracking-wider ring-1 ${statusBadge(active.status)}`}>
                          {active.status}
                        </span>
                            </div>
                          </div>
                          <div className="flex flex-shrink-0 items-center gap-2">
                            <select
                                value={active.status}
                                onChange={(e) => setStatus(active.id, e.target.value as FormSubmission['status'])}
                                className="h-9 rounded-full border border-white/10 bg-ink-950/50 px-3 text-xs font-medium text-white focus:border-brand-500/50 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                            >
                              <option value="new">New</option>
                              <option value="read">Read</option>
                              <option value="handled">Handled</option>
                            </select>
                            <button
                                onClick={() => remove(active.id)}
                                disabled={deleting}
                                aria-label="Delete submission"
                                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/10 px-3 text-xs font-medium text-ink-300 transition-colors hover:border-red-500/30 hover:bg-red-500/10 hover:text-red-200 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              <Trash2 className="size-3.5" />
                              {deleting ? 'Deleting…' : 'Delete'}
                            </button>
                          </div>
                        </div>

                        <div className="space-y-6 p-6">
                          <div className="grid gap-3 sm:grid-cols-2">
                            <Item icon={<Mail className="size-4" />} label="Email" value={active.email} />
                            <Item icon={<Building className="size-4" />} label="Company" value={active.company || '—'} />
                            <Item icon={<Phone className="size-4" />} label="Phone" value={active.phone || '—'} />
                            <Item icon={<Globe className="size-4" />} label="Locale" value={active.locale.toUpperCase()} />
                          </div>

                          <div className="rounded-xl border border-white/10 bg-ink-950/40 p-5">
                            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-ink-400">
                              <MessageSquare className="size-3.5" />
                              Message
                            </div>
                            <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-ink-100">
                              {active.message || '(no message)'}
                            </p>
                          </div>

                          <div className="grid gap-2.5 rounded-xl border border-white/10 bg-white/[0.02] p-5 text-xs text-ink-300">
                            <div className="flex items-center gap-2">
                              <span className={`size-1.5 rounded-full ${active.kvkkConsent ? 'bg-emerald-400' : 'bg-red-400'}`} />
                              KVKK consent: <span className="font-medium text-white">{active.kvkkConsent ? 'Yes' : 'No'}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className={`size-1.5 rounded-full ${active.marketingConsent ? 'bg-emerald-400' : 'bg-ink-500'}`} />
                              Marketing consent: <span className="font-medium text-white">{active.marketingConsent ? 'Yes' : 'No'}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                  )}
                </div>
              </div>
            </>
        )}
      </AdminShell>
  );
}

function Item({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
      <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
        <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-ink-400">
          {icon} {label}
        </div>
        <div className="mt-1.5 truncate text-sm text-white">{value}</div>
      </div>
  );
}