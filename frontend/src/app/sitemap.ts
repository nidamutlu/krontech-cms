import type { MetadataRoute } from 'next';
import { api } from '../lib/api';
import { locales } from '../i18n';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';
  const [products, posts, pages] = await Promise.all([
    api.getProducts().catch(() => []),
    api.getPosts().catch(() => []),
    api.getPages().catch(() => []),
  ]);
  const staticRoutes = ['', '/products', '/blog', '/resources', '/contact'];
  const items: MetadataRoute.Sitemap = [];
  for (const locale of locales) {
    for (const path of staticRoutes) {
      items.push({
        url: `${base}/${locale}${path}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: path === '' ? 1.0 : 0.7,
        alternates: {
          languages: Object.fromEntries(
              locales.map((l) => [l, `${base}/${l}${path}`]),
          ),
        },
      });
    }
    for (const p of products) {
      items.push({
        url: `${base}/${locale}/products/${p.slug}`,
        lastModified: new Date(p.updatedAt),
        changeFrequency: 'monthly',
        priority: 0.8,
        alternates: {
          languages: Object.fromEntries(
              locales.map((l) => [l, `${base}/${l}/products/${p.slug}`]),
          ),
        },
      });
    }
    for (const post of posts) {
      items.push({
        url: `${base}/${locale}/blog/${post.slug}`,
        lastModified: new Date(post.updatedAt),
        changeFrequency: 'monthly',
        priority: 0.6,
        alternates: {
          languages: Object.fromEntries(
              locales.map((l) => [l, `${base}/${l}/blog/${post.slug}`]),
          ),
        },
      });
    }
    for (const page of pages) {
      items.push({
        url: `${base}/${locale}/pages/${page.slug}`,
        lastModified: new Date(page.updatedAt),
        changeFrequency: 'monthly',
        priority: 0.5,
        alternates: {
          languages: Object.fromEntries(
              locales.map((l) => [l, `${base}/${l}/pages/${page.slug}`]),
          ),
        },
      });
    }
  }
  return items;
}