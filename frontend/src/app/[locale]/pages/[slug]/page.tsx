import { notFound } from 'next/navigation';
import { api } from '../../../../lib/api';
import { BlockRenderer } from '../../../../components/BlockRenderer';
import { PreviewBanner } from '../../../../components/PreviewBanner';
import type { Locale } from '../../../../i18n';
import type { Metadata } from 'next';

export const revalidate = 60;

export async function generateMetadata({
                                         params,
                                       }: { params: { locale: Locale; slug: string } }): Promise<Metadata> {
  try {
    const page = await api.getPageBySlug(params.slug);
    const tr = page.translations[params.locale] ?? page.translations.en;
    const seo = page.seo[params.locale] ?? page.seo.en ?? {};
    return {
      title: seo.metaTitle ?? tr?.title ?? page.slug,
      description: seo.metaDescription ?? tr?.description,
      alternates: {
        canonical: `/${params.locale}/pages/${params.slug}`,
        languages: {
          en: `/en/pages/${params.slug}`,
          tr: `/tr/pages/${params.slug}`,
        },
      },
      robots: seo.noindex ? { index: false, follow: false } : undefined,
    };
  } catch {
    return { title: 'Not found' };
  }
}

export default async function DynamicPage({
                                            params,
                                            searchParams,
                                          }: {
  params: { locale: Locale; slug: string };
  searchParams: { preview?: string };
}) {
  let page;
  try {
    page = await api.getPageBySlug(params.slug, searchParams.preview === 'true');
  } catch {
    notFound();
  }
  const tr = page.translations[params.locale] ?? page.translations.en;
  if (!tr) notFound();

  const faqJsonLd = (() => {
    const blocks = tr.blocks ?? [];
    const faqBlock = blocks.find((b) => b.type === 'faq');
    if (!faqBlock || faqBlock.type !== 'faq') return null;
    return {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqBlock.items.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    };
  })();

  const isPreview = searchParams.preview === 'true';

  return (
      <>
        {isPreview && (
            <PreviewBanner locale={params.locale} slug={params.slug} />
        )}
        {faqJsonLd && (
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
            />
        )}
        <BlockRenderer blocks={tr.blocks ?? []} />
      </>
  );
}