'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';
import type { Locale } from '../i18n';
import { t } from '../lib/dictionaries';
import { Button } from './ui/Button';

interface HeroProps {
  locale: Locale;
}

/**
 * Corporate hero — restrained, enterprise tone. The previous "security
 * console" treatment (terminal window, scanning beam, live telemetry strip)
 * was removed to align with krontech.com's professional B2B identity while
 * keeping a modern, structured layout.
 */
export function Hero({ locale }: HeroProps) {
  const tr = t(locale);

  return (
    <section className="relative isolate overflow-hidden border-b border-[var(--border-soft)] bg-[var(--surface-raised)] pt-24 pb-20 md:pt-32 md:pb-28">
      {/* Subtle corporate background — light grid + faint top wash */}
      <div
        className="absolute inset-0 -z-20 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_70%)]"
        aria-hidden
      />
      <div
        className="absolute left-1/2 top-0 -z-20 h-[420px] w-[1100px] -translate-x-1/2 rounded-full bg-brand-500/[0.05] blur-[120px]"
        aria-hidden
      />

      <div className="container-wide relative">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            <span>{tr.hero.eyebrow}</span>
          </div>

          <h1 className="mt-7 font-display text-4xl font-bold leading-[1.08] tracking-tight text-balance sm:text-5xl md:text-[3.5rem]">
            <span className="gradient-text-electric">{tr.hero.title}</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-muted)] md:text-lg text-balance">
            {tr.hero.subtitle}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Button href={`/${locale}/products`} variant="primary" size="lg" icon>
              {tr.hero.ctaPrimary}
            </Button>
            <Button href={`/${locale}/contact`} variant="secondary" size="lg">
              {tr.hero.ctaSecondary}
            </Button>
          </div>

          <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-sm text-[var(--text-muted)]">
            {tr.hero.kpis.map((kpi) => (
              <li key={kpi} className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-brand-600" />
                <span>{kpi}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Corporate capability band — replaces the console card */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-16 grid max-w-5xl gap-px overflow-hidden rounded-2xl border border-[var(--border-soft)] bg-[var(--border-soft)] shadow-[0_1px_2px_rgba(20,42,77,0.04),0_18px_44px_-26px_rgba(20,42,77,0.20)] sm:grid-cols-3"
        >
          {[
            {
              t: locale === 'en' ? 'Zero-Trust Access' : 'Sıfır Güven Erişimi',
              d:
                locale === 'en'
                  ? 'Continuous identity validation for every privileged request, on-prem or cloud.'
                  : 'Şirket içi veya bulutta her ayrıcalıklı istek için sürekli kimlik doğrulama.',
            },
            {
              t: locale === 'en' ? 'Audit & Compliance' : 'Denetim ve Uyumluluk',
              d:
                locale === 'en'
                  ? 'Built-in ISO 27001, PCI-DSS, SOX, KVKK and GDPR reporting.'
                  : 'Yerleşik ISO 27001, PCI-DSS, SOX, KVKK ve GDPR raporlama.',
            },
            {
              t: locale === 'en' ? 'Telco-Grade Scale' : 'Telko Ölçeğinde',
              d:
                locale === 'en'
                  ? 'Proven across large telecom and enterprise deployments worldwide.'
                  : 'Dünya çapında büyük telekom ve kurumsal kurulumlarda kanıtlanmış.',
            },
          ].map((f) => (
            <div key={f.t} className="bg-[var(--surface-card)] p-7">
              <ShieldCheck className="size-6 text-brand-600" />
              <h3 className="mt-4 text-base font-semibold tracking-tight text-[var(--text-strong)]">
                {f.t}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                {f.d}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
