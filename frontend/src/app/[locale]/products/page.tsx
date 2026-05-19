import { api } from '../../../lib/api';
import { ProductCard } from '../../../components/ProductCard';
import { CTASection } from '../../../components/CTASection';
import { t } from '../../../lib/dictionaries';
import type { Locale } from '../../../i18n';
import type { Metadata } from 'next';
import { Layers } from 'lucide-react';

export const revalidate = 60;

export async function generateMetadata({
  params,
}: { params: { locale: Locale } }): Promise<Metadata> {
  const tr = t(params.locale);
  return {
    title: tr.sections.productsTitle,
    description: tr.sections.productsSubtitle,
    alternates: {
      canonical: `/${params.locale}/products`,
      languages: { en: '/en/products', tr: '/tr/products' },
    },
  };
}

export default async function ProductsPage({ params }: { params: { locale: Locale } }) {
  const locale = params.locale;
  const tr = t(locale);
  const products = await api.getProducts().catch(() => []);

  return (
    <>
      <section className="relative isolate overflow-hidden pt-28 pb-14 md:pt-36">
        <div className="absolute inset-0 -z-10 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_70%)]" />
        <div className="absolute inset-0 -z-10 bg-radial-fade" />
        <div className="absolute left-1/2 top-0 -z-10 h-[400px] w-[1000px] -translate-x-1/2 rounded-full bg-brand-500/10 blur-[120px]" />

        <div className="container-wide mx-auto max-w-3xl text-center">
          <div className="eyebrow mx-auto">
            <Layers className="size-3 text-brand-400" />
            <span>{locale === 'en' ? 'Product portfolio' : 'Ürün portföyü'}</span>
          </div>
          <h1 className="mt-7 font-display text-4xl font-bold tracking-tight md:text-6xl">
            <span className="gradient-text-electric">{tr.sections.productsTitle}</span>
          </h1>
          <p className="mt-6 text-base text-ink-300 md:text-lg">{tr.sections.productsSubtitle}</p>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-wide">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product, i) => (
              <ProductCard key={product.id} product={product} locale={locale} index={i} />
            ))}
          </div>
        </div>
      </section>

      <CTASection locale={locale} />
    </>
  );
}
