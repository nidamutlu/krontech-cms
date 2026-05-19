'use client';

import { Sparkles } from 'lucide-react';
import type { Locale } from '../i18n';
import { t } from '../lib/dictionaries';
import { Button } from './ui/Button';

export function CTASection({ locale }: { locale: Locale }) {
  const tr = t(locale);
  return (
    <section className="relative py-24 md:py-28">
      <div className="container-wide">
        <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-brand-950 via-ink-900 to-ink-950 px-8 py-16 md:px-16 md:py-24">
          {/* Glow blobs */}
          <div className="absolute -right-32 -top-32 size-[28rem] rounded-full bg-brand-500/25 blur-[120px]" />
          <div className="absolute -bottom-40 -left-32 size-[28rem] rounded-full bg-electric-600/20 blur-[120px]" />
          {/* Grid */}
          <div className="absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />
          {/* Top hairline */}
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-400/60 to-transparent" />

          <div className="relative mx-auto max-w-3xl text-center">
            <div className="eyebrow mx-auto">
              <Sparkles className="size-3 text-brand-400" />
              <span>{locale === 'en' ? 'Get started' : 'Başlayın'}</span>
            </div>
            <h2 className="mt-7 font-display text-3xl font-bold tracking-tight text-white md:text-5xl">
              <span className="gradient-text-electric">{tr.sections.ctaTitle}</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base text-ink-200 md:text-lg">
              {tr.sections.ctaSubtitle}
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Button href={`/${locale}/contact`} size="lg" icon>
                {tr.nav.requestDemo}
              </Button>
              <Button href={`/${locale}/products`} variant="secondary" size="lg">
                {tr.sections.viewAll}
              </Button>
            </div>

            {/* Trust footnote */}
            <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-400">
              {locale === 'en'
                ? '1,500+ deployments · 35+ countries · 6 continents'
                : '1.500+ kurulum · 35+ ülke · 6 kıta'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
