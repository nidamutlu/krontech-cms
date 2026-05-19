import { api } from '../../../lib/api';
import { BlogCard } from '../../../components/BlogCard';
import { t } from '../../../lib/dictionaries';
import type { Locale } from '../../../i18n';
import type { Metadata } from 'next';
import { BookOpen } from 'lucide-react';

export const revalidate = 60;

export async function generateMetadata({
  params,
}: { params: { locale: Locale } }): Promise<Metadata> {
  return {
    title: 'Blog',
    description:
      params.locale === 'en'
        ? 'Latest insights on cybersecurity, PAM, telemetry, and telco from Kron experts.'
        : 'Kron uzmanlarından siber güvenlik, PAM, telemetri ve telekom üzerine en son içgörüler.',
    alternates: {
      canonical: `/${params.locale}/blog`,
      languages: { en: '/en/blog', tr: '/tr/blog' },
    },
  };
}

export default async function BlogPage({ params }: { params: { locale: Locale } }) {
  const locale = params.locale;
  const tr = t(locale);
  const posts = await api.getPosts().catch(() => []);

  return (
    <>
      <section className="relative isolate overflow-hidden pt-28 pb-14 md:pt-36">
        <div className="absolute inset-0 -z-10 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_70%)]" />
        <div className="absolute inset-0 -z-10 bg-radial-fade" />
        <div className="absolute left-1/2 top-0 -z-10 h-[400px] w-[1000px] -translate-x-1/2 rounded-full bg-brand-500/10 blur-[120px]" />

        <div className="container-wide mx-auto max-w-3xl text-center">
          <div className="eyebrow mx-auto">
            <BookOpen className="size-3 text-brand-400" />
            <span>{tr.nav.blog}</span>
          </div>
          <h1 className="mt-7 font-display text-4xl font-bold tracking-tight md:text-6xl">
            <span className="gradient-text-electric">{tr.sections.blogTitle}</span>
          </h1>
          <p className="mt-6 text-base text-ink-300 md:text-lg">{tr.sections.blogSubtitle}</p>
        </div>
      </section>

      <section className="pb-28">
        <div className="container-wide">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, i) => (
              <BlogCard key={post.id} post={post} locale={locale} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
