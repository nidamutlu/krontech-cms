import type { Locale } from '../i18n';

export type ContentBlock =
    | { type: 'hero'; eyebrow?: string; title: string; subtitle?: string; cta?: { label: string; href: string }; backgroundImage?: string }
    | { type: 'features'; title: string; items: { title: string; description: string; icon?: string }[] }
    | { type: 'stats'; title?: string; items: { label: string; value: string }[] }
    | { type: 'faq'; title: string; items: { question: string; answer: string }[] }
    | { type: 'cta'; title: string; description?: string; cta: { label: string; href: string } }
    | { type: 'richText'; html: string };

export interface SeoMeta {
  metaTitle?: string;
  metaDescription?: string;
  canonical?: string;
  ogImage?: string;
  noindex?: boolean;
  keywords?: string[];
  structuredData?: Record<string, unknown>;
}

export interface PageTranslation {
  title: string;
  description?: string;
  blocks: ContentBlock[];
}

export interface Page {
  id: string;
  slug: string;
  translations: Partial<Record<Locale, PageTranslation>>;
  seo: Partial<Record<Locale, SeoMeta>>;
  status: 'draft' | 'published';
  publishedAt: string | null;
  scheduledAt: string | null;
  version: number;
  createdAt: string;
  updatedAt: string;
}

export interface Redirect {
  id: string;
  fromPath: string;
  toPath: string;
  statusCode: 301 | 302;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AuditLog {
  id: string;
  actorEmail: string;
  action: string;
  entityType: string;
  entityId: string;
  metadata: Record<string, unknown>;
  createdAt: string;
}

export interface PageVersion {
  id: string;
  pageId: string;
  version: number;
  editedBy: string;
  createdAt: string;
}

export interface ProductTranslation {
  name: string;
  tagline: string;
  shortDescription: string;
  features: string[];
  blocks?: ContentBlock[];
}

export interface Product {
  id: string;
  slug: string;
  category: string;
  iconKey: string;
  heroImage: string;
  order: number;
  translations: Partial<Record<Locale, ProductTranslation>>;
  seo: Partial<Record<Locale, SeoMeta>>;
  status: 'draft' | 'published';
  createdAt: string;
  updatedAt: string;
}

export interface PostTranslation {
  title: string;
  excerpt: string;
  body: string;
  readingTime?: number;
}

export interface Post {
  id: string;
  slug: string;
  category: string;
  coverImage: string;
  author: string;
  translations: Partial<Record<Locale, PostTranslation>>;
  seo: Partial<Record<Locale, SeoMeta>>;
  status: 'draft' | 'published';
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface FormSubmission {
  id: string;
  formType: 'contact' | 'demo';
  name: string;
  email: string;
  company: string;
  phone: string;
  message: string;
  kvkkConsent: boolean;
  marketingConsent: boolean;
  locale: string;
  status: 'new' | 'read' | 'handled';
  createdAt: string;
}

export interface MediaAsset {
  id: string;
  filename: string;
  mimeType: string;
  size: number;
  url: string;
  alt: string;
  uploadedBy: string;
  createdAt: string;
}