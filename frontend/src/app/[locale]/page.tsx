import { Hero } from '../../components/Hero';
import { ProductCard } from '../../components/ProductCard';
import { BlogCard } from '../../components/BlogCard';
import { StatsSection } from '../../components/StatsSection';
import { CTASection } from '../../components/CTASection';
import { Button } from '../../components/ui/Button';
import { api } from '../../lib/api';
import { t } from '../../lib/dictionaries';
import type { Locale } from '../../i18n';
import type { Metadata } from 'next';
import { Layers, BookOpen, Zap } from 'lucide-react';

export const revalidate = 60;

export async function generateMetadata({
                                         params,
                                       }: { params: { locale: Locale } }): Promise<Metadata> {
  const tr = t(params.locale);
  return {
    title: 'Kron — Telecom & Cybersecurity Technologies',
    description: tr.hero.subtitle,
    alternates: {
      canonical: `/${params.locale}`,
      languages: { en: '/en', tr: '/tr' },
    },
    openGraph: {
      title: 'Kron — Telecom & Cybersecurity Technologies',
      description: tr.hero.subtitle,
      type: 'website',
      locale: params.locale === 'tr' ? 'tr_TR' : 'en_US',
      images: [
        {
          url: '/kron-logo.png',
          width: 1200,
          height: 630,
          alt: 'Kron Technologies',
        },
      ],
    },
  };
}

export default async function HomePage({ params }: { params: { locale: Locale } }) {
  const locale = params.locale;
  const tr = t(locale);

  const [products, posts] = await Promise.all([
    api.getProducts().catch(() => []),
    api.getPosts().catch(() => []),
  ]);

  const featuredProducts = products.slice(0, 6);
  const recentPosts = posts.slice(0, 4);

  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Kron Technologies',
    url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
    description: tr.hero.subtitle,
    sameAs: [
      'https://www.linkedin.com/company/krontech',
      'https://x.com/kron_tech',
    ],
  };

  return (
      <>
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />

        <Hero locale={locale} />

        {/* Section divider */}
        <div className="container-wide">
          <div className="divider-glow" />
        </div>

        {/* ============ Products ============ */}
        <section className="relative py-24 md:py-32" id="products">
          {/* Soft backdrop */}
          <div className="pointer-events-none absolute inset-x-0 top-1/3 -z-10 mx-auto h-[400px] w-[800px] rounded-full bg-brand-500/[0.06] blur-[120px]" />

          <div className="container-wide">
            <div className="mx-auto max-w-2xl text-center">
              <div className="eyebrow mx-auto">
                <Layers className="size-3 text-brand-400" />
                <span>{locale === 'en' ? 'Product portfolio' : 'Ürün portföyü'}</span>
              </div>
              <h2 className="mt-6 font-display text-3xl font-bold tracking-tight text-white md:text-5xl">
                <span className="gradient-text">{tr.sections.productsTitle}</span>
              </h2>
              <p className="mt-5 text-base leading-relaxed text-ink-300 md:text-lg">
                {tr.sections.productsSubtitle}
              </p>
            </div>

            <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featuredProducts.map((product, i) => (
                  <ProductCard key={product.id} product={product} locale={locale} index={i} />
              ))}
            </div>

            <div className="mt-14 text-center">
              <Button href={`/${locale}/products`} variant="secondary" icon>
                {tr.sections.viewAll}
              </Button>
            </div>
          </div>
        </section>

        <StatsSection locale={locale} />

        {/* ============ Why Kron ============ */}
        <section className="relative py-24 md:py-28">
          <div className="container-wide">
            <div className="grid items-center gap-12 md:grid-cols-2 lg:gap-16">
              <div>
                <div className="eyebrow">
                  <Zap className="size-3 text-brand-400" />
                  <span>{locale === 'en' ? 'Why Kron' : 'Neden Kron'}</span>
                </div>
                <h2 className="mt-6 font-display text-3xl font-bold tracking-tight text-white md:text-5xl">
                  <span className="gradient-text">{tr.sections.whyTitle}</span>
                </h2>
                <p className="mt-6 text-base leading-relaxed text-ink-300 md:text-lg">
                  {tr.sections.whyBody}
                </p>

                <ul className="mt-8 space-y-4">
                  {[
                    locale === 'en' ? 'Privileged access management trusted by Tier-1 banks' : 'Tier-1 bankaların güvendiği ayrıcalıklı erişim yönetimi',
                    locale === 'en' ? 'Telco AAA serving subscribers at carrier scale' : 'Operatör ölçeğinde aboneye hizmet veren telekom AAA',
                    locale === 'en' ? 'KuppingerCole Overall Leader in PAM' : 'PAM\'de KuppingerCole Genel Lider',
                  ].map((point) => (
                      <li key={point} className="flex items-start gap-3 text-sm text-ink-200">
                        <span className="mt-1.5 inline-block size-1.5 flex-shrink-0 rounded-full bg-brand-400 ring-2 ring-brand-400/20" />
                        <span>{point}</span>
                      </li>
                  ))}
                </ul>

                <div className="mt-10">
                  <Button href={`/${locale}/pages/about-us`} variant="secondary" icon>
                    {tr.sections.learnMore}
                  </Button>
                </div>
              </div>

              {/* Visual: "console" panel */}
              <div className="relative h-[460px] overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-brand-950 via-ink-900 to-ink-950 corner-brackets">
                <div className="absolute inset-0 bg-grid-sm opacity-30" />
                <div className="absolute right-0 top-0 size-80 -translate-y-1/3 translate-x-1/3 rounded-full bg-brand-500/25 blur-3xl" />
                <div className="absolute bottom-0 left-0 size-80 translate-y-1/3 -translate-x-1/3 rounded-full bg-electric-600/20 blur-3xl" />

                {/* Top bar */}
                <div className="absolute inset-x-0 top-0 flex items-center justify-between border-b border-white/[0.06] bg-white/[0.02] px-5 py-3">
                  <div className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-ink-600" />
                    <span className="size-2 rounded-full bg-ink-600" />
                    <span className="size-2 rounded-full bg-brand-400/80" />
                  </div>
                  <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-400">
                    kron / overview
                  </div>
                </div>

                <div className="relative flex h-full flex-col items-center justify-center p-10 text-center">
                  <div className="relative">
                    <div className="absolute inset-0 -m-8 rounded-full bg-brand-400/20 blur-2xl" />
                    <div className="relative font-display text-7xl font-bold gradient-text md:text-8xl">18</div>
                  </div>
                  <div className="mt-4 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-300">
                    {locale === 'en' ? 'Years of innovation' : 'Yıllık inovasyon'}
                  </div>

                  <div className="mt-10 grid w-full max-w-sm grid-cols-3 gap-3 text-center">
                    {[
                      { v: 'PAM', l: locale === 'en' ? 'Leader' : 'Lider' },
                      { v: 'AAA', l: 'Telco' },
                      { v: 'DDM', l: 'Data' },
                    ].map((x) => (
                        <div
                            key={x.v}
                            className="group relative overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.03] p-3.5 transition-all hover:border-brand-400/40 hover:bg-brand-400/[0.06]"
                        >
                          <div className="font-display text-base font-bold text-white">{x.v}</div>
                          <div className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.15em] text-ink-400">
                            {x.l}
                          </div>
                        </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============ Blog ============ */}
        <section className="relative py-24 md:py-28">
          <div className="container-wide">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
              <div>
                <div className="eyebrow">
                  <BookOpen className="size-3 text-brand-400" />
                  <span>{locale === 'en' ? 'Insights' : 'İçgörüler'}</span>
                </div>
                <h2 className="mt-6 font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
                  <span className="gradient-text">{tr.sections.blogTitle}</span>
                </h2>
                <p className="mt-3 text-ink-300">{tr.sections.blogSubtitle}</p>
              </div>
              <Button href={`/${locale}/blog`} variant="ghost" icon>
                {tr.sections.viewAll}
              </Button>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-2">
              {recentPosts.map((post, i) => (
                  <BlogCard key={post.id} post={post} locale={locale} index={i} />
              ))}
            </div>
          </div>
        </section>

        <CTASection locale={locale} />
      </>
  );
}
