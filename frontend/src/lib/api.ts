import type {
  Page,
  Post,
  Product,
  FormSubmission,
  Redirect,
  AuditLog,
  PageVersion,
  MediaAsset,
} from './types';

const PUBLIC_API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';
const INTERNAL_API_URL = process.env.INTERNAL_API_URL ?? PUBLIC_API_URL;

function isServer(): boolean {
  return typeof window === 'undefined';
}

function baseUrl(): string {
  return isServer() ? INTERNAL_API_URL : PUBLIC_API_URL;
}

interface FetchOptions {
  token?: string;
  next?: { revalidate?: number; tags?: string[] };
  cache?: RequestCache;
}

async function apiFetch<T>(path: string, opts: FetchOptions = {}): Promise<T> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (opts.token) headers.Authorization = `Bearer ${opts.token}`;
  const res = await fetch(`${baseUrl()}/api${path}`, {
    headers,
    next: opts.next ?? { revalidate: 60 },
    cache: opts.cache,
  });
  if (!res.ok) {
    throw new Error(`API ${path} -> ${res.status}`);
  }
  return res.json() as Promise<T>;
}

async function apiSend<T>(
    path: string,
    method: 'POST' | 'PATCH' | 'DELETE',
    body?: unknown,
    token?: string,
): Promise<T> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(`${baseUrl()}/api${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
    cache: 'no-store',
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`API ${path} -> ${res.status} ${text}`);
  }
  return res.json() as Promise<T>;
}

export const api = {
  // Public reads
  getProducts: () => apiFetch<Product[]>('/products', { next: { revalidate: 60 } }),
  getProductBySlug: (slug: string, preview = false) =>
      apiFetch<Product>(`/products/${slug}${preview ? '?preview=true' : ''}`, {
        next: { revalidate: preview ? 0 : 60 },
      }),
  getPosts: () => apiFetch<Post[]>('/posts', { next: { revalidate: 60 } }),
  getPostBySlug: (slug: string, preview = false) =>
      apiFetch<Post>(`/posts/${slug}${preview ? '?preview=true' : ''}`, {
        next: { revalidate: preview ? 0 : 60 },
      }),
  getPageBySlug: (slug: string, preview = false) =>
      apiFetch<Page>(`/pages/${slug}${preview ? '?preview=true' : ''}`, {
        next: { revalidate: preview ? 0 : 60 },
      }),
  getPages: () => apiFetch<Page[]>('/pages', { next: { revalidate: 60 } }),

  // Auth
  login: (email: string, password: string) =>
      apiSend<{ access_token: string; user: { id: string; email: string; name: string; role: string } }>(
          '/auth/login',
          'POST',
          { email, password },
      ),
  me: (token: string) =>
      apiFetch<{ userId: string; email: string; role: string }>('/auth/me', { token, cache: 'no-store' }),

  // Admin CMS
  adminListProducts: (token: string) =>
      apiFetch<Product[]>('/products?all=true', { token, cache: 'no-store' }),
  adminListPosts: (token: string) =>
      apiFetch<Post[]>('/posts?all=true', { token, cache: 'no-store' }),
  adminListPages: (token: string) =>
      apiFetch<Page[]>('/pages?all=true', { token, cache: 'no-store' }),
  adminUpdateProduct: (token: string, id: string, patch: Partial<Product>) =>
      apiSend<Product>(`/products/${id}`, 'PATCH', patch, token),
  adminUpdatePost: (token: string, id: string, patch: Partial<Post>) =>
      apiSend<Post>(`/posts/${id}`, 'PATCH', patch, token),
  adminUpdatePage: (token: string, id: string, patch: Partial<Page>) =>
      apiSend<Page>(`/pages/${id}`, 'PATCH', patch, token),

  // Forms
  submitForm: (data: {
    formType: 'contact' | 'demo';
    name: string;
    email: string;
    company?: string;
    phone?: string;
    message?: string;
    kvkkConsent: boolean;
    marketingConsent?: boolean;
    locale: string;
    website?: string;
  }) => apiSend<{ ok: true; id: string }>('/forms/submit', 'POST', data),
  adminListSubmissions: (token: string) =>
      apiFetch<FormSubmission[]>('/forms/submissions', { token, cache: 'no-store' }),
  adminUpdateSubmission: (token: string, id: string, status: 'new' | 'read' | 'handled') =>
      apiSend<FormSubmission>(`/forms/submissions/${id}`, 'PATCH', { status }, token),
  adminDeleteSubmission: (token: string, id: string) =>
      apiSend<{ ok: true; id: string }>(`/forms/submissions/${id}`, 'DELETE', undefined, token),

  // Redirects (URL migration / SEO preservation)
  adminListRedirects: (token: string) =>
      apiFetch<Redirect[]>('/redirects', { token, cache: 'no-store' }),
  adminCreateRedirect: (
      token: string,
      data: { fromPath: string; toPath: string; statusCode?: 301 | 302 },
  ) => apiSend<Redirect>('/redirects', 'POST', data, token),
  adminDeleteRedirect: (token: string, id: string) =>
      apiSend<{ ok: true }>(`/redirects/${id}`, 'DELETE', undefined, token),

  // Audit log
  adminListAudit: (token: string) =>
      apiFetch<AuditLog[]>('/audit/logs', { token, cache: 'no-store' }),

  // Page version history
  adminListPageVersions: (token: string, pageId: string) =>
      apiFetch<PageVersion[]>(`/pages/${pageId}/versions`, {
        token,
        cache: 'no-store',
      }),
  adminRestorePageVersion: (token: string, pageId: string, versionId: string) =>
      apiSend<Page>(
          `/pages/${pageId}/versions/${versionId}/restore`,
          'POST',
          undefined,
          token,
      ),

  // Media library
  adminListMedia: (token: string) =>
      apiFetch<MediaAsset[]>('/media', { token, cache: 'no-store' }),
  adminUploadMedia: async (token: string, file: File, alt: string): Promise<MediaAsset> => {
    const form = new FormData();
    form.append('file', file);
    if (alt) form.append('alt', alt);
    const res = await fetch(`${baseUrl()}/api/media/upload`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: form,
      cache: 'no-store',
    });
    if (!res.ok) {
      const text = await res.text().catch(() => '');
      throw new Error(text || `Upload failed (${res.status})`);
    }
    return res.json() as Promise<MediaAsset>;
  },
  adminDeleteMedia: (token: string, id: string) =>
      apiSend<{ ok: true; id: string }>(`/media/${id}`, 'DELETE', undefined, token),
};

export { PUBLIC_API_URL };