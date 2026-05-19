'use client';

import { useEffect, useState } from 'react';
import { ScrollText } from 'lucide-react';
import { AdminShell, useToken } from '../../../components/AdminShell';
import { api } from '../../../lib/api';
import type { AuditLog } from '../../../lib/types';

const ACTION_COLOR: Record<string, string> = {
  create: 'bg-emerald-500/10 text-emerald-300',
  update: 'bg-blue-500/10 text-blue-300',
  publish: 'bg-brand-500/10 text-brand-300',
  delete: 'bg-red-500/10 text-red-300',
  login: 'bg-ink-500/10 text-ink-300',
};

export default function AdminAuditPage() {
  const token = useToken();
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) return;
    api
      .adminListAudit(token)
      .catch(() => [])
      .then((l) => {
        setLogs(l);
        setLoading(false);
      });
  }, [token]);

  return (
    <AdminShell title="Audit Log">
      <div className="mb-6 flex items-center gap-2 text-sm text-ink-300">
        <ScrollText className="size-4 text-brand-300" />
        <p>
          Basic-level audit trail of every mutating action (create / update /
          publish / delete) and scheduled publishing events.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/10">
        {loading ? (
          <div className="p-8 text-center text-sm text-ink-400">Loading…</div>
        ) : logs.length === 0 ? (
          <div className="p-8 text-center text-sm text-ink-400">
            No audit entries yet.
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-white/[0.03] text-left text-xs uppercase tracking-wider text-ink-500">
              <tr>
                <th className="px-5 py-3 font-medium">When</th>
                <th className="px-5 py-3 font-medium">Actor</th>
                <th className="px-5 py-3 font-medium">Action</th>
                <th className="px-5 py-3 font-medium">Entity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {logs.map((l) => (
                <tr key={l.id} className="text-ink-200">
                  <td className="whitespace-nowrap px-5 py-3 font-mono text-xs text-ink-400">
                    {new Date(l.createdAt).toLocaleString()}
                  </td>
                  <td className="px-5 py-3">{l.actorEmail}</td>
                  <td className="px-5 py-3">
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                        ACTION_COLOR[l.action] ?? 'bg-ink-500/10 text-ink-300'
                      }`}
                    >
                      {l.action}
                    </span>
                  </td>
                  <td className="px-5 py-3 font-mono text-xs">
                    {l.entityType}
                    {l.entityId ? (
                      <span className="text-ink-500"> · {l.entityId.slice(0, 8)}</span>
                    ) : null}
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
