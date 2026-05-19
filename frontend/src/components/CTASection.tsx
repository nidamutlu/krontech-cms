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
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 to-brand-900 px-8 py-16 md:px-16 md:py-20">
          {/* Single restrained accent wash (no neon blobs) */}
          <div className="absolute -right-24 -top-24 size-[24rem] rounded-full bg-white/[0.05] blur-[120px]" aria-hidden />

          <div className="relative mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-white/90">
              <Sparkles className="size-3" />
              <span>{locale === 'en' ? 'Get started' : 'Başlayın'}</span>
            </div>
            <h2 className="mt-7 font-display text-3xl font-bold tracking-tight text-white md:text-5xl">
              {tr.sections.ctaTitle}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base text-white/80 md:text-lg">
              {tr.sections.ctaSubtitle}
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Button
                href={`/${locale}/contact`}
                size="lg"
                icon
                className="!bg-white !text-brand-800 hover:!bg-white/90"
              >
                {tr.nav.requestDemo}
              </Button>
              <Button
                href={`/${locale}/products`}
                size="lg"
                className="!border !border-white/30 !bg-transparent !text-white hover:!bg-white/10"
              >
                {tr.sections.viewAll}
              </Button>
            </div>

            <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-white/60">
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
