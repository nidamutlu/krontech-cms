import Link from 'next/link';
import { FileText, BookOpen, Mic, Newspaper, ArrowUpRight, Folder } from 'lucide-react';
import { t } from '../../../lib/dictionaries';
import type { Locale } from '../../../i18n';
import type { Metadata } from 'next';

export const revalidate = 60;

export async function generateMetadata({
  params,
}: { params: { locale: Locale } }): Promise<Metadata> {
  return {
    title: params.locale === 'en' ? 'Resources' : 'Kaynaklar',
    description:
      params.locale === 'en'
        ? 'Datasheets, case studies, blogs, and podcasts from Kron Technologies.'
        : 'Kron Technologies\'tan veri sayfaları, vaka çalışmaları, bloglar ve podcastler.',
    alternates: {
      canonical: `/${params.locale}/resources`,
      languages: { en: '/en/resources', tr: '/tr/resources' },
    },
  };
}

export default function ResourcesPage({ params }: { params: { locale: Locale } }) {
  const locale = params.locale;
  const tr = t(locale);

  const sections = [
    {
      href: `/${locale}/blog`,
      icon: <BookOpen className="size-6" strokeWidth={1.6} />,
      title: tr.nav.blog,
      code: 'INS-01',
      desc:
        locale === 'en'
          ? 'In-depth articles on cybersecurity, PAM, and telemetry.'
          : 'Siber güvenlik, PAM ve telemetri üzerine derinlemesine makaleler.',
    },
    {
      href: `/${locale}/resources#datasheets`,
      icon: <FileText className="size-6" strokeWidth={1.6} />,
      title: locale === 'en' ? 'Datasheets' : 'Veri Sayfaları',
      code: 'DOC-02',
      desc:
        locale === 'en'
          ? 'Detailed product specifications and capability sheets.'
          : 'Ayrıntılı ürün özellikleri ve yetenek sayfaları.',
    },
    {
      href: `/${locale}/resources#case-studies`,
      icon: <Newspaper className="size-6" strokeWidth={1.6} />,
      title: locale === 'en' ? 'Case Studies' : 'Vaka Çalışmaları',
      code: 'CSE-03',
      desc:
        locale === 'en'
          ? 'Real-world deployments from Tier-1 telcos and financial institutions.'
          : 'Tier-1 telekomlar ve finansal kurumlardan gerçek dünya kurulumları.',
    },
    {
      href: `/${locale}/resources#podcast`,
      icon: <Mic className="size-6" strokeWidth={1.6} />,
      title: 'Podcast',
      code: 'PDC-04',
      desc:
        locale === 'en'
          ? 'Kron CyberPulse — professional insights on Privileged Access.'
          : 'Kron CyberPulse — Ayrıcalıklı Erişim üzerine profesyonel içgörüler.',
    },
  ];

  return (
    <>
      <section className="relative isolate overflow-hidden pt-28 pb-14 md:pt-36">
        <div className="absolute inset-0 -z-10 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_70%)]" />
        <div className="absolute inset-0 -z-10 bg-radial-fade" />
        <div className="absolute left-1/2 top-0 -z-10 h-[400px] w-[1000px] -translate-x-1/2 rounded-full bg-brand-500/10 blur-[120px]" />

        <div className="container-wide mx-auto max-w-3xl text-center">
          <div className="eyebrow mx-auto">
            <Folder className="size-3 text-brand-400" />
            <span>{tr.nav.resources}</span>
          </div>
          <h1 className="mt-7 font-display text-4xl font-bold tracking-tight md:text-6xl">
            <span className="gradient-text-electric">
              {locale === 'en' ? 'Cybersecurity Resources' : 'Siber Güvenlik Kaynakları'}
            </span>
          </h1>
          <p className="mt-6 text-base text-[var(--text-muted)] md:text-lg">
            {locale === 'en'
              ? 'Explore our library of case studies, datasheets, and blogs.'
              : 'Vaka çalışmaları, veri sayfaları ve blog kütüphanemizi keşfedin.'}
          </p>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-wide">
          <div className="grid gap-6 md:grid-cols-2">
            {sections.map((s) => (
              <Link
                key={s.title}
                href={s.href}
                className="group relative flex items-start gap-5 overflow-hidden rounded-2xl border border-[var(--border-soft)] bg-[var(--surface-card)] p-8 transition-all duration-500 hover:-translate-y-1 hover:border-brand-500/40 hover:bg-brand-500/[0.04] corner-brackets hairline-top"
              >
                <div className="pointer-events-none absolute -right-16 -top-16 size-40 rounded-full bg-brand-400/0 blur-3xl transition-all duration-700 group-hover:bg-brand-400/20" />

                <div className="relative inline-flex size-14 flex-shrink-0 items-center justify-center rounded-xl bg-brand-400/[0.08] text-brand-300 ring-1 ring-inset ring-brand-400/25 transition-all duration-500 group-hover:bg-brand-400/[0.16] group-hover:text-brand-200 group-hover:scale-110">
                  {s.icon}
                </div>
                <div className="relative flex-1">
                  <div className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[var(--text-muted)] transition-colors group-hover:text-brand-300">
                    {s.code}
                  </div>
                  <div className="mt-1 flex items-center gap-2">
                    <h3 className="font-display text-xl font-semibold text-[var(--text-strong)] tracking-tight">
                      {s.title}
                    </h3>
                    <ArrowUpRight className="size-4 text-[var(--text-muted)] transition-all duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-300" />
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">{s.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
