import Link from 'next/link';
import { FileText, BookOpen, Mic, Newspaper, ArrowUpRight, Folder, ArrowDown } from 'lucide-react';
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

        <ResourceSection
            id="datasheets"
            icon={<FileText className="size-5" />}
            code="DOC-02"
            title={locale === 'en' ? 'Datasheets' : 'Veri Sayfaları'}
            description={
              locale === 'en'
                  ? 'Detailed product specifications and capability sheets for every Kron product.'
                  : 'Her Kron ürünü için ayrıntılı ürün özellikleri ve yetenek sayfaları.'
            }
            items={[
              {
                title: locale === 'en' ? 'Kron PAM — Datasheet' : 'Kron PAM — Veri Sayfası',
                meta: locale === 'en' ? 'PDF · 2 pages' : 'PDF · 2 sayfa',
                href: '/resources/datasheets/kron-pam-datasheet.pdf',
              },
              {
                title: locale === 'en' ? 'AAA Solution — Datasheet' : 'AAA Çözümü — Veri Sayfası',
                meta: locale === 'en' ? 'PDF · 2 pages' : 'PDF · 2 sayfa',
                href: '/resources/datasheets/aaa-solution-datasheet.pdf',
              },
              {
                title: locale === 'en' ? 'Telemetry Pipeline — Datasheet' : 'Telemetri Boru Hattı — Veri Sayfası',
                meta: locale === 'en' ? 'PDF · 2 pages' : 'PDF · 2 sayfa',
                href: '/resources/datasheets/telemetry-pipeline-datasheet.pdf',
              },
              {
                title: locale === 'en' ? 'Database Access Manager — Datasheet' : 'Veritabanı Erişim Yöneticisi — Veri Sayfası',
                meta: locale === 'en' ? 'PDF · 2 pages' : 'PDF · 2 sayfa',
                href: '/resources/datasheets/dam-datasheet.pdf',
              },
            ]}
            locale={locale}
        />

        <ResourceSection
            id="case-studies"
            icon={<Newspaper className="size-5" />}
            code="CSE-03"
            title={locale === 'en' ? 'Case Studies' : 'Vaka Çalışmaları'}
            description={
              locale === 'en'
                  ? 'Real-world deployments from Tier-1 telcos, financial institutions and the public sector.'
                  : 'Tier-1 telekomlar, finansal kurumlar ve kamu sektöründen gerçek dünya kurulumları.'
            }
            items={[
              {
                title:
                    locale === 'en'
                        ? 'European Tier-1 Telco Cuts Privileged Risk by 70%'
                        : 'Avrupa Tier-1 Telekom Ayrıcalıklı Riski %70 Azalttı',
                meta: locale === 'en' ? 'Telecom · 12 min read' : 'Telekom · 12 dk okuma',
                href: '/resources/case-studies/case-tier1-telco.pdf',
              },
              {
                title:
                    locale === 'en'
                        ? 'Major Bank Achieves PCI-DSS Continuous Compliance'
                        : 'Büyük Banka Sürekli PCI-DSS Uyumluluğu Sağladı',
                meta: locale === 'en' ? 'Finance · 9 min read' : 'Finans · 9 dk okuma',
                href: '/resources/case-studies/case-major-bank.pdf',
              },
              {
                title:
                    locale === 'en'
                        ? 'National Healthcare Provider Locks Down 8,000 Servers'
                        : 'Ulusal Sağlık Sağlayıcı 8.000 Sunucuyu Kilitledi',
                meta: locale === 'en' ? 'Healthcare · 11 min read' : 'Sağlık · 11 dk okuma',
                href: '/resources/case-studies/case-healthcare.pdf',
              },
            ]}
            locale={locale}
        />

        <ResourceSection
            id="podcast"
            icon={<Mic className="size-5" />}
            code="PDC-04"
            title="Kron CyberPulse"
            description={
              locale === 'en'
                  ? 'Professional insights on Privileged Access, Zero Trust, and modern cybersecurity strategy.'
                  : 'Ayrıcalıklı Erişim, Sıfır Güven ve modern siber güvenlik stratejisi üzerine profesyonel içgörüler.'
            }
            items={[
              {
                title:
                    locale === 'en'
                        ? 'Ep. 12 — The Future of Identity-First Security'
                        : 'Bölüm 12 — Kimlik Öncelikli Güvenliğin Geleceği',
                meta: locale === 'en' ? 'Transcript · 2 pages' : 'Transkript · 2 sayfa',
                href: '/resources/podcast/cyberpulse-ep12-transcript.pdf',
              },
              {
                title:
                    locale === 'en'
                        ? 'Ep. 11 — Privileged Access in Hybrid Cloud Environments'
                        : 'Bölüm 11 — Hibrit Bulutta Ayrıcalıklı Erişim',
                meta: locale === 'en' ? 'Transcript · 2 pages' : 'Transkript · 2 sayfa',
                href: '/resources/podcast/cyberpulse-ep11-transcript.pdf',
              },
              {
                title:
                    locale === 'en'
                        ? 'Ep. 10 — Lessons from 1,500+ Enterprise Deployments'
                        : 'Bölüm 10 — 1.500+ Kurumsal Kurulumdan Dersler',
                meta: locale === 'en' ? 'Transcript · 2 pages' : 'Transkript · 2 sayfa',
                href: '/resources/podcast/cyberpulse-ep10-transcript.pdf',
              },
            ]}
            locale={locale}
        />
      </>
  );
}

interface ResourceSectionProps {
  id: string;
  icon: React.ReactNode;
  code: string;
  title: string;
  description: string;
  items: { title: string; meta: string; href: string }[];
  locale: Locale;
}

function ResourceSection({ id, icon, code, title, description, items, locale }: ResourceSectionProps) {
  const downloadLabel = locale === 'en' ? 'Download' : 'İndir';
  return (
      <section
          id={id}
          className="scroll-mt-28 border-t border-[var(--border-soft)] bg-[var(--surface-raised)] py-20"
      >
        <div className="container-wide">
          <div className="grid gap-12 lg:grid-cols-[1fr_2fr]">
            <div>
              <div className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-brand-700">
                {code}
              </div>
              <h2 className="mt-3 flex items-center gap-3 font-display text-3xl font-bold tracking-tight text-[var(--text-strong)]">
              <span className="inline-flex size-9 items-center justify-center rounded-lg bg-brand-500/10 text-brand-700 ring-1 ring-brand-500/20">
                {icon}
              </span>
                {title}
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
                {description}
              </p>
            </div>

            <ul className="divide-y divide-[var(--border-soft)] overflow-hidden rounded-2xl border border-[var(--border-soft)] bg-[var(--surface-card)]">
              {items.map((item) => (
                  <li key={item.title}>
                    <a
                        href={item.href}
                        download
                        className="group flex items-center justify-between gap-4 px-6 py-5 transition-colors hover:bg-[var(--surface-raised)]"
                    >
                      <div className="min-w-0 flex-1">
                        <h3 className="truncate text-sm font-semibold text-[var(--text-strong)] transition-colors group-hover:text-brand-700">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                          {item.meta}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-500/30 bg-brand-500/[0.06] px-3.5 py-1.5 text-[11px] font-semibold text-brand-700 transition-all group-hover:border-brand-500/60 group-hover:bg-brand-500/[0.12]">
                    <ArrowDown className="size-3.5 transition-transform group-hover:translate-y-0.5" />
                        {downloadLabel}
                  </span>
                    </a>
                  </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
  );
}