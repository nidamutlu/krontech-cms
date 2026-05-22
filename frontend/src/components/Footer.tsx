import Link from 'next/link';
import { Linkedin, Twitter, Youtube, Instagram, ShieldCheck, MapPin, Mail } from 'lucide-react';
import type { Locale } from '../i18n';
import { t } from '../lib/dictionaries';
import { KronLogo } from './KronLogo';
import { api } from '../lib/api';
import type { Product } from '../lib/types';

interface FooterProps {
  locale: Locale;
}

export async function Footer({ locale }: FooterProps) {
  const tr = t(locale);

  const allProducts = await api.getProducts().catch(() => [] as Product[]);
  const products = allProducts.slice(0, 5);

  const productLinks = products.map((p) => ({
    href: `/${locale}/products/${p.slug}`,

    label:
        p.translations[locale]?.name ??
        p.translations.en?.name ??
        p.slug,
  }));

  const companyLinks = [
    { href: `/${locale}/pages/about-us`, label: tr.nav.about },
    { href: `/${locale}/contact`, label: tr.nav.contact },
  ];

  const resourceLinks = [
    { href: `/${locale}/blog`, label: tr.nav.blog },
    { href: `/${locale}/resources`, label: tr.nav.resources },
  ];

  const compliance = [
    'ISO 27001',
    'ISO 9001',
    'PCI-DSS',
    'SOC 2',
    'KVKK',
    'GDPR',
  ];

  return (
      <footer className="relative mt-32 border-t border-[var(--border-soft)] bg-[var(--surface-page)]">
        {/* Top hairline */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-400/40 to-transparent" />

        {/* Compliance marquee */}
        <div className="border-b border-[var(--border-soft)] bg-white/[0.015]">
          <div className="container-wide flex items-center gap-6 overflow-hidden py-5">
            <div className="hidden flex-shrink-0 items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[var(--text-muted)] md:flex">
              <ShieldCheck className="size-3.5 text-brand-400" />
              {locale === 'en' ? 'Certifications' : 'Sertifikalar'}
            </div>
            <div className="marquee flex-1">
              <div className="marquee-track">
                {[...compliance, ...compliance, ...compliance].map((c, i) => (
                    <span
                        key={`${c}-${i}`}
                        className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]"
                    >
                  {c}
                      <span className="ml-14 inline-block size-1 rounded-full bg-ink-700 align-middle" />
                </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="container-wide py-20">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Brand block */}
            <div className="lg:col-span-5">
              <Link href={`/${locale}`} className="inline-flex items-center">
                <KronLogo size="md" />
              </Link>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
                {locale === 'en'
                    ? 'Cutting-edge cybersecurity and telecom software, trusted in 35+ countries across mission-critical infrastructure.'
                    : '35+ ülkede kritik altyapılarda güvenilen, en ileri siber güvenlik ve telekom yazılımları.'}
              </p>

              {/* Contact strip */}
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                <a
                    href="mailto:info@krontech.com"
                    className="group inline-flex items-center gap-2.5 rounded-xl border border-[var(--border-soft)] bg-[var(--surface-card)] px-3.5 py-2.5 text-sm text-[var(--text-body)] transition-all hover:border-brand-400/30 hover:bg-brand-400/[0.04] hover:text-[var(--text-strong)]"
                >
                  <Mail className="size-4 text-brand-300 transition-transform group-hover:scale-110" />
                  info@krontech.com
                </a>
                <div className="inline-flex items-center gap-2.5 rounded-xl border border-[var(--border-soft)] bg-[var(--surface-card)] px-3.5 py-2.5 text-sm text-[var(--text-body)]">
                  <MapPin className="size-4 text-brand-300" />
                  Istanbul, Türkiye
                </div>
              </div>

              {/* Social */}
              <div className="mt-7 flex items-center gap-3">
                {[
                  { href: 'https://www.linkedin.com/company/krontech', label: 'LinkedIn', icon: Linkedin },
                  { href: 'https://x.com/kron_tech', label: 'X', icon: Twitter },
                  { href: 'https://www.instagram.com/kron.tech/', label: 'Instagram', icon: Instagram },
                  { href: 'https://www.youtube.com/', label: 'YouTube', icon: Youtube },
                ].map(({ href, label, icon: Icon }) => (
                    <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener"
                        aria-label={label}
                        className="group inline-flex size-10 items-center justify-center rounded-lg border border-[var(--border-soft)] bg-[var(--surface-card)] text-[var(--text-muted)] transition-all hover:-translate-y-0.5 hover:border-brand-400/40 hover:bg-brand-400/[0.06] hover:text-[var(--text-strong)]"
                    >
                      <Icon className="size-4 transition-transform group-hover:scale-110" />
                    </a>
                ))}
              </div>
            </div>

            {/* Link columns */}
            <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
              <FooterCol title={tr.footer.products} links={productLinks} />
              <FooterCol title={tr.footer.company} links={companyLinks} />
              <FooterCol title={tr.footer.resources} links={resourceLinks} />
            </div>
          </div>

          {/* Bottom strip */}
          <div className="mt-16 flex flex-col-reverse items-start justify-between gap-4 border-t border-[var(--border-soft)] pt-6 text-xs text-[var(--text-muted)] md:flex-row md:items-center">
            <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-mono uppercase tracking-[0.18em]">
              <span className="size-1.5 rounded-full bg-signal-400" />
              <span>{locale === 'en' ? 'All systems operational' : 'Tüm sistemler çalışıyor'}</span>
            </span>
              <span className="text-ink-700">/</span>
              <p>{tr.footer.copyright}</p>
            </div>
            <div className="flex gap-5">
              <Link href={`/${locale}/pages/privacy-policy`} className="hover:text-[var(--text-strong)] transition-colors">
                {locale === 'en' ? 'Privacy' : 'Gizlilik'}
              </Link>
              <Link href={`/${locale}/pages/cookie-policy`} className="hover:text-[var(--text-strong)] transition-colors">
                {locale === 'en' ? 'Cookies' : 'Çerezler'}
              </Link>
            </div>
          </div>
        </div>
      </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
      <div>
        <h4 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] text-brand-300">
          {title}
        </h4>
        <ul className="mt-5 space-y-3 text-sm">
          {links.map((l) => (
              <li key={l.href}>
                <Link
                    href={l.href}
                    className="group inline-flex items-center gap-1 text-[var(--text-body)] transition-all hover:gap-2 hover:text-[var(--text-strong)]"
                >
                  <span className="inline-block size-1 rounded-full bg-brand-400/0 transition-colors group-hover:bg-brand-400" />
                  {l.label}
                </Link>
              </li>
          ))}
        </ul>
      </div>
  );
}