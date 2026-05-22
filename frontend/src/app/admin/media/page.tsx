'use client';

import { useEffect, useRef, useState, type DragEvent } from 'react';
import {
  UploadCloud,
  Trash2,
  Copy,
  CheckCircle2,
  AlertCircle,
  Image as ImageIcon,
  FileText,
  Search,
  Loader2,
} from 'lucide-react';
import { AdminShell, useToken } from '../../../components/AdminShell';
import { api } from '../../../lib/api';
import type { MediaAsset } from '../../../lib/types';

const ACCEPT = 'image/png,image/jpeg,image/webp,image/avif,image/svg+xml,application/pdf';
const MAX_BYTES = 10 * 1024 * 1024;

export default function AdminMediaPage() {
  const token = useToken();
  const [items, setItems] = useState<MediaAsset[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploadState, setUploadState] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');
  const [uploadMsg, setUploadMsg] = useState('');
  const [copied, setCopied] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [altDraft, setAltDraft] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const fileInput = useRef<HTMLInputElement | null>(null);

  const load = async () => {
    if (!token) return;
    setLoading(true);
    setItems(await api.adminListMedia(token).catch(() => []));
    setLoading(false);
  };

  useEffect(() => { void load(); }, [token]);

  const acceptFile = (file: File): string | null => {
    if (file.size > MAX_BYTES) return `File too large (${formatBytes(file.size)} > 10 MB).`;
    const accepted = ACCEPT.split(',');
    if (!accepted.includes(file.type)) {
      return `Unsupported file type: ${file.type || 'unknown'}.`;
    }
    return null;
  };

  const handleUpload = async (file: File) => {
    if (!token) return;
    const rejection = acceptFile(file);
    if (rejection) {
      setUploadState('error');
      setUploadMsg(rejection);
      return;
    }
    setUploadState('uploading');
    setUploadMsg(`Uploading ${file.name}…`);
    try {
      await api.adminUploadMedia(token, file, altDraft.trim());
      setAltDraft('');
      if (fileInput.current) fileInput.current.value = '';
      setUploadState('success');
      setUploadMsg(`Uploaded ${file.name}.`);
      await load();
      setTimeout(() => setUploadState('idle'), 2400);
    } catch (e) {
      setUploadState('error');
      setUploadMsg((e as Error).message || 'Upload failed.');
    }
  };

  const handleDelete = async (id: string) => {
    if (!token) return;
    if (!confirm('Delete this asset? It will no longer be available to pages or products.')) return;
    await api.adminDeleteMedia(token, id).catch(() => null);
    await load();
  };

  const copyUrl = async (url: string, id: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(id);
      setTimeout(() => setCopied(null), 1400);
    } catch {

    }
  };

  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) void handleUpload(file);
  };

  const filtered = items.filter(
      (it) =>
          it.filename.toLowerCase().includes(query.toLowerCase()) ||
          it.alt.toLowerCase().includes(query.toLowerCase()),
  );
  const totalBytes = items.reduce((sum, it) => sum + it.size, 0);

  return (
      <AdminShell title="Media">
        <div className="space-y-6">
          {/* Upload card */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-lg font-semibold text-white">Upload new asset</h2>
                <p className="mt-1 text-xs text-ink-400">
                  PNG, JPEG, WebP, AVIF, SVG or PDF · max 10 MB. Uploaded assets become reusable across pages, products and blog posts.
                </p>
              </div>
              <div className="text-right text-xs text-ink-500">
                <div>{items.length} assets</div>
                <div className="mt-0.5">{formatBytes(totalBytes)} total</div>
              </div>
            </div>

            <div
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={onDrop}
                onClick={() => fileInput.current?.click()}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') fileInput.current?.click(); }}
                className={`mt-5 cursor-pointer rounded-2xl border-2 border-dashed p-10 text-center transition-all ${
                    dragOver
                        ? 'border-brand-500/70 bg-brand-500/[0.08]'
                        : uploadState === 'uploading'
                            ? 'border-brand-500/40 bg-brand-500/[0.04]'
                            : 'border-white/15 bg-ink-950/40 hover:border-brand-500/40 hover:bg-brand-500/[0.04]'
                }`}
            >
              <input
                  ref={fileInput}
                  type="file"
                  accept={ACCEPT}
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) void handleUpload(f);
                  }}
                  className="hidden"
              />
              <div className="flex flex-col items-center gap-3">
                <div className={`flex size-14 items-center justify-center rounded-2xl ${
                    uploadState === 'uploading'
                        ? 'bg-brand-500/20 text-brand-300'
                        : 'bg-brand-500/10 text-brand-300 ring-1 ring-brand-500/30'
                }`}>
                  {uploadState === 'uploading' ? (
                      <Loader2 className="size-6 animate-spin" />
                  ) : (
                      <UploadCloud className="size-6" />
                  )}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">
                    {uploadState === 'uploading'
                        ? 'Uploading…'
                        : dragOver
                            ? 'Drop file to upload'
                            : 'Drop file here, or click to choose'}
                  </div>
                  <div className="mt-1 text-xs text-ink-400">
                    PNG · JPEG · WebP · AVIF · SVG · PDF — up to 10 MB
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="alt-text" className="block text-[11px] font-medium uppercase tracking-wider text-ink-400">
                Alt text (optional, recommended for accessibility & SEO)
              </label>
              <input
                  id="alt-text"
                  value={altDraft}
                  onChange={(e) => setAltDraft(e.target.value)}
                  placeholder="Describe the asset for screen readers…"
                  className="mt-1.5 h-10 w-full rounded-lg border border-white/10 bg-ink-950/60 px-3 text-sm text-white placeholder:text-ink-500 focus:border-brand-500/50 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
              />
            </div>

            {uploadState !== 'idle' && (
                <div className={`mt-4 flex items-start gap-2 rounded-xl border px-4 py-3 text-sm ${
                    uploadState === 'error'
                        ? 'border-red-500/30 bg-red-500/10 text-red-200'
                        : uploadState === 'success'
                            ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200'
                            : 'border-brand-500/30 bg-brand-500/10 text-brand-200'
                }`}>
                  {uploadState === 'error' ? (
                      <AlertCircle className="mt-0.5 size-4 flex-shrink-0" />
                  ) : uploadState === 'success' ? (
                      <CheckCircle2 className="mt-0.5 size-4 flex-shrink-0" />
                  ) : (
                      <Loader2 className="mt-0.5 size-4 flex-shrink-0 animate-spin" />
                  )}
                  <span>{uploadMsg}</span>
                </div>
            )}
          </div>

          {/* Library */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.03]">
            <div className="flex items-center justify-between gap-4 border-b border-white/5 p-5">
              <h2 className="font-display text-lg font-semibold text-white">Media library</h2>
              <div className="relative w-full max-w-xs">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-500" />
                <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search by filename or alt text…"
                    className="w-full rounded-lg border border-white/10 bg-ink-950/50 py-2 pl-9 pr-3 text-sm text-white placeholder:text-ink-500 focus:border-brand-500/50 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                />
              </div>
            </div>

            {loading ? (
                <div className="flex items-center justify-center p-16 text-sm text-ink-400">
                  <Loader2 className="mr-3 size-4 animate-spin text-brand-400" />
                  Loading media…
                </div>
            ) : filtered.length === 0 ? (
                <div className="p-16 text-center text-sm text-ink-500">
                  {items.length === 0
                      ? 'No media uploaded yet. Use the form above to add your first asset.'
                      : 'No assets match your search.'}
                </div>
            ) : (
                <ul className="grid gap-px bg-white/5 p-px sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {filtered.map((m) => (
                      <li key={m.id} className="bg-ink-950/40">
                        <MediaCard
                            asset={m}
                            copied={copied === m.id}
                            onCopy={() => copyUrl(m.url, m.id)}
                            onDelete={() => handleDelete(m.id)}
                        />
                      </li>
                  ))}
                </ul>
            )}
          </div>
        </div>
      </AdminShell>
  );
}

function MediaCard({
                     asset,
                     copied,
                     onCopy,
                     onDelete,
                   }: {
  asset: MediaAsset;
  copied: boolean;
  onCopy: () => void;
  onDelete: () => void;
}) {
  const isImage = asset.mimeType.startsWith('image/');
  return (
      <div className="group flex flex-col gap-3 p-4">
        <div className="relative aspect-video overflow-hidden rounded-lg border border-white/10 bg-white/[0.02]">
          {isImage ? (

              <img
                  src={asset.url}
                  alt={asset.alt || asset.filename}
                  className="size-full object-cover transition-transform group-hover:scale-105"
                  loading="lazy"
              />
          ) : (
              <div className="flex size-full items-center justify-center text-ink-500">
                <FileText className="size-10" strokeWidth={1.5} />
              </div>
          )}
          <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-md bg-ink-950/80 px-2 py-0.5 text-[10px] font-medium uppercase tracking-widest text-ink-200 backdrop-blur">
          {isImage ? <ImageIcon className="size-3" /> : <FileText className="size-3" />}
            {asset.mimeType.split('/')[1]}
        </span>
        </div>
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-medium text-white" title={asset.filename}>
            {asset.filename}
          </div>
          <div className="mt-0.5 text-[11px] text-ink-500">
            {formatBytes(asset.size)} · {new Date(asset.createdAt).toLocaleDateString()}
          </div>
          {asset.alt && (
              <div className="mt-1.5 line-clamp-2 text-[11px] italic text-ink-400" title={asset.alt}>
                “{asset.alt}”
              </div>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
              type="button"
              onClick={onCopy}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md border border-white/10 px-2.5 py-1.5 text-[11px] font-medium text-ink-200 transition-colors hover:border-brand-500/40 hover:bg-brand-500/[0.08]"
          >
            {copied ? (
                <>
                  <CheckCircle2 className="size-3.5 text-emerald-400" />
                  Copied
                </>
            ) : (
                <>
                  <Copy className="size-3.5" />
                  Copy URL
                </>
            )}
          </button>
          <button
              type="button"
              onClick={onDelete}
              className="rounded-md border border-white/10 p-1.5 text-ink-400 transition-colors hover:border-red-500/40 hover:bg-red-500/[0.08] hover:text-red-300"
              aria-label="Delete asset"
          >
            <Trash2 className="size-3.5" />
          </button>
        </div>
      </div>
  );
}

function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.min(sizes.length - 1, Math.floor(Math.log(bytes) / Math.log(k)));
  return `${(bytes / Math.pow(k, i)).toFixed(i === 0 ? 0 : 1)} ${sizes[i]}`;
}