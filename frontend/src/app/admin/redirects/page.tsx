'use client';

import { useEffect, useState } from 'react';
import { ArrowRight, Plus, Trash2, Repeat } from 'lucide-react';
import { AdminShell, useToken } from '../../../components/AdminShell';
import { api } from '../../../lib/api';
import type { Redirect } from '../../../lib/types';

export default function AdminRedirectsPage() {
  const token = useToken();
  const [redirects, setRedirects] = useState<Redirect[]>([]);
  const [loading, setLoading] = useState(true);
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [code, setCode] = useState<301 | 302>(301);
  const [error, setError] = useState('');

  const load = async () => {
    if (!token) return;
    setLoading(true);
    setRedirects(await api.adminListRedirects(token).catch(() => []));
    setLoading(false);
  };

  useEffect(() => {
    void load();
  }, [token]);

  const add = async () => {
    if (!token) return;
    setError('');
    try {
      await api.adminCreateRedirect(token, {
        fromPath: from,
        toPath: to,
        statusCode: code,
      });
      setFrom('');
      setTo('');
      await load();
    } catch (e) {
      setError((e as Error).message);
    }
  };

  const remove = async (id: string) => {
    if (!token) return;
    await api.adminDeleteRedirect(token, id);
    await load();
  };

  return (
    <AdminShell title="Redirects">
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
        <div className="flex items-center gap-2 text-sm text-ink-300">
          <Repeat className="size-4 text-brand-300" />
          <p>
            Map legacy krontech.com URLs to new paths. Used by the Next.js
            middleware to preserve SEO during migration (301/302).
          </p>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_1fr_auto_auto]">
          <input
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            placeholder="/old-pam-page"
            className="h-11 rounded-xl border border-white/10 bg-white/[0.02] px-4 text-sm text-white placeholder:text-ink-500 focus:border-brand-400 focus:outline-none"
          />
          <input
            value={to}
            onChange={(e) => setTo(e.target.value)}
            placeholder="/en/products/kron-pam"
            className="h-11 rounded-xl border border-white/10 bg-white/[0.02] px-4 text-sm text-white placeholder:text-ink-500 focus:border-brand-400 focus:outline-none"
          />
          <select
            value={code}
            onChange={(e) =>
              setCode(Number(e.target.value) === 302 ? 302 : 301)
            }
            className="h-11 rounded-xl border border-white/10 bg-white/[0.02] px-3 text-sm text-white focus:border-brand-400 focus:outline-none"
          >
            <option value={301}>301</option>
            <option value={302}>302</option>
          </select>
          <button
            onClick={add}
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-brand-500 px-5 text-sm font-semibold text-ink-950 transition-colors hover:bg-brand-400"
          >
            <Plus className="size-4" /> Add
          </button>
        </div>
        {error && <p className="mt-3 text-sm text-red-400">{error}</p>}
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
        {loading ? (
          <div className="p-8 text-center text-sm text-ink-400">Loading…</div>
        ) : redirects.length === 0 ? (
          <div className="p-8 text-center text-sm text-ink-400">
            No redirects configured yet.
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-white/[0.03] text-left text-xs uppercase tracking-wider text-ink-500">
              <tr>
                <th className="px-5 py-3 font-medium">From</th>
                <th className="px-5 py-3 font-medium">To</th>
                <th className="px-5 py-3 font-medium">Code</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {redirects.map((r) => (
                <tr key={r.id} className="text-ink-200">
                  <td className="px-5 py-3 font-mono text-xs">{r.fromPath}</td>
                  <td className="px-5 py-3">
                    <span className="inline-flex items-center gap-2 font-mono text-xs">
                      <ArrowRight className="size-3 text-ink-500" />
                      {r.toPath}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <span className="rounded-full bg-brand-500/10 px-2 py-0.5 text-xs text-brand-300">
                      {r.statusCode}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <button
                      onClick={() => remove(r.id)}
                      className="text-ink-500 transition-colors hover:text-red-400"
                      aria-label="Delete redirect"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </AdminShell>
  );
}
