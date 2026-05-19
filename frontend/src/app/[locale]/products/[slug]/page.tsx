import { notFound } from 'next/navigation';
import { CheckCircle2, Box } from 'lucide-react';
import { api } from '../../../../lib/api';
import { Button } from '../../../../components/ui/Button';
import { BlockRenderer } from '../../../../components/BlockRenderer';
import { CTASection } from '../../../../components/CTASection';
import { t } from '../../../../lib/dictionaries';
import type { Locale } from '../../../../i18n';
import type { Metadata } from 'next';

export const revalidate = 60;

export async function generateStaticParams() {
  const products = await api.getProducts().catch(() => []);
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
                                         params,
                                       }: { params: { locale: Locale; slug: string } }): Promise<Metadata> {
  try {
    const product = await api.getProductBySlug(params.slug);
    const content = product.translations[params.locale] ?? product.translations.en;
    const seo = product.seo[params.locale] ?? product.seo.en ?? {};
    return {
      title: seo.metaTitle ?? content?.name ?? 'Product',
      description: seo.metaDescription ?? content?.shortDescription,
      alternates: {
        canonical: `/${params.locale}/products/${params.slug}`,
        languages: {
          en: `/en/products/${params.slug}`,
          tr: `/tr/products/${params.slug}`,
        },
      },
      openGraph: {
        title: seo.metaTitle ?? content?.name,
        description: seo.metaDescription ?? content?.shortDescription,
        type: 'article',
      },
    };
  } catch {
    return { title: 'Product not found' };
  }
}

export default async function ProductDetailPage({
                                                  params,
                                                  searchParams,
                                                }: {
  params: { locale: Locale; slug: string };
  searchParams: { preview?: string };
}) {
  let product;
  try {
    product = await api.getProductBySlug(
      params.slug,
      searchParams.preview === 'true',
    );
  } catch {
    notFound();
  }
  const locale = params.locale;
  const tr = t(locale);
  const content = product.translations[locale] ?? product.translations.en;
  if (!content) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: content.name,
    description: content.shortDescription,
    brand: { '@type': 'Brand', name: 'Kron' },
    category: product.category,
  };

  return (
      <>
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <section className="relative isolate overflow-hidden pt-28 pb-16 md:pt-36">
          <div className="absolute inset-0 -z-10 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
          <div className="absolute inset-0 -z-10 bg-radial-fade" />
          <div className="absolute left-1/2 top-0 -z-10 h-[500px] w-[1100px] -translate-x-1/2 rounded-full bg-brand-500/15 blur-[140px]" />

          <div className="container-wide mx-auto max-w-4xl text-center">
            {product.category && (
                <div className="eyebrow mx-auto">
                  <Box className="size-3 text-brand-400" />
                  <span>{product.category}</span>
                </div>
            )}
            <h1 className="mt-7 font-display text-4xl font-bold leading-[1.1] tracking-tight text-balance md:text-6xl">
              <span className="gradient-text-electric">{content.name}</span>
            </h1>
            {content.tagline && (
                <p className="mt-6 text-lg text-brand-200 text-balance md:text-xl">{content.tagline}</p>
            )}
            <p className="mx-auto mt-5 max-w-2xl text-base text-[var(--text-muted)] text-balance md:text-lg">
              {content.shortDescription}
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Button href={`/${locale}/contact`} size="lg" icon>{tr.nav.requestDemo}</Button>
              <Button href={`/${locale}/products`} variant="secondary" size="lg">
                {locale === 'en' ? 'All Products' : 'Tüm Ürünler'}
              </Button>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-24">
          <div className="container-wide mx-auto max-w-5xl">
            <div className="text-center">
              <div className="eyebrow mx-auto">
                <CheckCircle2 className="size-3 text-brand-400" />
                <span>{locale === 'en' ? 'Capabilities' : 'Yetenekler'}</span>
              </div>
              <h2 className="mt-6 font-display text-3xl font-bold text-[var(--text-strong)] md:text-4xl">
                <span className="gradient-text">
                  {locale === 'en' ? 'Key capabilities' : 'Temel yetenekler'}
                </span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-[var(--text-muted)]">
                {locale === 'en'
                    ? 'Everything you need to run a zero-trust privileged access program at scale.'
                    : 'Sıfır güven ayrıcalıklı erişim programını ölçekte yürütmek için ihtiyacınız olan her şey.'}
              </p>
            </div>

            <div className="mt-14 grid gap-4 md:grid-cols-2">
              {content.features.map((feat, i) => (
                  <div
                      key={i}
                      className="group relative flex items-start gap-4 overflow-hidden rounded-2xl border border-[var(--border-soft)] bg-[var(--surface-card)] p-6 transition-all duration-500 hover:-translate-y-0.5 hover:border-brand-500/40 hover:bg-brand-500/[0.04] hairline-top"
                  >
                    <div className="mt-0.5 inline-flex size-9 flex-shrink-0 items-center justify-center rounded-lg bg-brand-400/[0.08] text-brand-300 ring-1 ring-inset ring-brand-400/25 transition-all duration-500 group-hover:bg-brand-400/[0.16] group-hover:scale-110">
                      <CheckCircle2 className="size-5" />
                    </div>
                    <div className="flex-1">
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <p className="mt-1 text-base leading-relaxed text-[var(--text-strong)]">{feat}</p>
                    </div>
                  </div>
              ))}
            </div>
          </div>
        </section>

        {content.blocks && content.blocks.length > 0 && <BlockRenderer blocks={content.blocks} />}

        <CTASection locale={locale} />
      </>
  );
}
