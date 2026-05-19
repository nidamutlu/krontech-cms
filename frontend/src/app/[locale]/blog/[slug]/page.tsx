import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Calendar, Clock, ArrowLeft } from 'lucide-react';
import { api } from '../../../../lib/api';
import { CTASection } from '../../../../components/CTASection';
import type { Locale } from '../../../../i18n';
import type { Metadata } from 'next';

export const revalidate = 60;

export async function generateStaticParams() {
  const posts = await api.getPosts().catch(() => []);
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: { params: { locale: Locale; slug: string } }): Promise<Metadata> {
  try {
    const post = await api.getPostBySlug(params.slug);
    const content = post.translations[params.locale] ?? post.translations.en;
    const seo = post.seo[params.locale] ?? post.seo.en ?? {};
    return {
      title: seo.metaTitle ?? content?.title,
      description: seo.metaDescription ?? content?.excerpt,
      alternates: {
        canonical: `/${params.locale}/blog/${params.slug}`,
        languages: {
          en: `/en/blog/${params.slug}`,
          tr: `/tr/blog/${params.slug}`,
        },
      },
      openGraph: {
        title: seo.metaTitle ?? content?.title,
        description: seo.metaDescription ?? content?.excerpt,
        type: 'article',
        publishedTime: post.publishedAt ?? undefined,
        authors: [post.author],
      },
    };
  } catch {
    return { title: 'Post not found' };
  }
}

export default async function PostPage({
  params,
  searchParams,
}: {
  params: { locale: Locale; slug: string };
  searchParams: { preview?: string };
}) {
  let post;
  try {
    post = await api.getPostBySlug(params.slug, searchParams.preview === 'true');
  } catch {
    notFound();
  }
  const locale = params.locale;
  const content = post.translations[locale] ?? post.translations.en;
  if (!content) notFound();

  const date = post.publishedAt ? new Date(post.publishedAt) : new Date(post.createdAt);
  const dateStr = date.toLocaleDateString(locale === 'en' ? 'en-US' : 'tr-TR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: content.title,
    description: content.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: { '@type': 'Person', name: post.author },
    publisher: { '@type': 'Organization', name: 'Kron Technologies' },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="relative pt-28 md:pt-36">
        <div className="absolute inset-x-0 top-0 -z-10 h-[600px] bg-grid opacity-30 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_70%)]" />
        <div className="absolute inset-x-0 top-0 -z-10 h-[600px] bg-radial-fade" />

        <div className="container-wide mx-auto max-w-3xl">
          <Link
            href={`/${locale}/blog`}
            className="group inline-flex items-center gap-2 text-sm text-[var(--text-muted)] transition-colors hover:text-[var(--text-strong)]"
          >
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
            {locale === 'en' ? 'Back to blog' : 'Bloga dön'}
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-3 text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-400/25 bg-brand-400/[0.06] px-3 py-1 font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-brand-200">
              <span className="size-1 rounded-full bg-brand-400" />
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.15em] text-[var(--text-muted)]">
              <Calendar className="size-3" />
              {dateStr}
            </span>
            {content.readingTime && (
              <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.15em] text-[var(--text-muted)]">
                <Clock className="size-3" />
                {content.readingTime} min
              </span>
            )}
          </div>

          <h1 className="mt-7 font-display text-4xl font-bold leading-[1.1] tracking-tight text-[var(--text-strong)] md:text-5xl">
            <span className="gradient-text-electric">{content.title}</span>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-[var(--text-muted)]">{content.excerpt}</p>

          <div className="mt-10 flex items-center gap-3 border-b border-[var(--border-soft)] pb-8">
            <div className="relative flex size-11 items-center justify-center rounded-full bg-gradient-to-br from-brand-300 to-brand-500 font-display text-base font-semibold text-ink-950 ring-1 ring-white/20">
              {post.author.charAt(0)}
            </div>
            <div className="text-sm">
              <div className="font-medium text-[var(--text-strong)]">{post.author}</div>
              <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                Kron Technologies
              </div>
            </div>
          </div>

          <div
            className="mt-12 mb-20 prose-kron"
            dangerouslySetInnerHTML={{ __html: content.body }}
          />
        </div>
      </article>

      <CTASection locale={locale} />
    </>
  );
}
