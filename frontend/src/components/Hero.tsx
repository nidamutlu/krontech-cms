'use client';

import { motion } from 'framer-motion';
import { Shield, Sparkles, CheckCircle2, ArrowUpRight, Lock, Activity, Zap } from 'lucide-react';
import type { Locale } from '../i18n';
import { t } from '../lib/dictionaries';
import { Button } from './ui/Button';

interface HeroProps {
  locale: Locale;
}

export function Hero({ locale }: HeroProps) {
  const tr = t(locale);

  return (
    <section className="relative isolate overflow-hidden pt-24 pb-24 md:pt-32 md:pb-32">
      {/* ============= Background layers ============= */}
      {/* Grid */}
      <div className="absolute inset-0 -z-20 bg-grid opacity-50 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      {/* Radial fade */}
      <div className="absolute inset-0 -z-20 bg-radial-fade" />
      {/* Top glow */}
      <div className="absolute left-1/2 top-0 -z-20 h-[640px] w-[1200px] -translate-x-1/2 rounded-full bg-brand-500/15 blur-[140px]" />
      {/* Secondary glow */}
      <div className="absolute right-1/4 top-40 -z-20 h-[400px] w-[400px] rounded-full bg-electric-500/10 blur-[120px]" />

      {/* Decorative orbiting lines (SVG) */}
      <svg
        className="absolute left-1/2 top-32 -z-10 h-[600px] w-[1100px] -translate-x-1/2 opacity-[0.07] md:opacity-[0.10]"
        viewBox="0 0 1100 600"
        fill="none"
        aria-hidden
      >
        <defs>
          <linearGradient id="orbit" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0" />
            <stop offset="50%" stopColor="#22d3ee" stopOpacity="1" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
          </linearGradient>
        </defs>
        <ellipse cx="550" cy="300" rx="500" ry="160" stroke="url(#orbit)" strokeWidth="1" />
        <ellipse cx="550" cy="300" rx="380" ry="120" stroke="url(#orbit)" strokeWidth="1" />
        <ellipse cx="550" cy="300" rx="240" ry="80" stroke="url(#orbit)" strokeWidth="1" />
      </svg>

      <div className="container-wide relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-5xl text-center"
        >
          {/* Eyebrow */}
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            <span>{tr.hero.eyebrow}</span>
          </div>

          {/* Headline */}
          <h1 className="mt-8 font-display text-4xl font-bold leading-[1.05] tracking-tight text-balance text-white sm:text-5xl md:text-[3.75rem] lg:text-[4.5rem]">
            <span className="gradient-text-electric">{tr.hero.title}</span>
          </h1>

          {/* Subtitle */}
          <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-ink-300 md:text-lg text-balance">
            {tr.hero.subtitle}
          </p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-3"
          >
            <Button href={`/${locale}/products`} variant="primary" size="lg" icon>
              {tr.hero.ctaPrimary}
            </Button>
            <Button href={`/${locale}/contact`} variant="secondary" size="lg">
              {tr.hero.ctaSecondary}
            </Button>
          </motion.div>

          {/* KPIs */}
          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-12 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-sm text-ink-300"
          >
            {tr.hero.kpis.map((kpi) => (
              <li key={kpi} className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-brand-400" />
                <span>{kpi}</span>
              </li>
            ))}
          </motion.ul>
        </motion.div>

        {/* ============= Console card (signature visual) ============= */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto mt-20 max-w-5xl"
        >
          {/* Outer glow */}
          <div className="absolute -inset-px rounded-3xl bg-gradient-to-r from-brand-400/30 via-electric-500/30 to-brand-400/30 opacity-60 blur-md" />

          <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-white/[0.06] to-white/[0.01] shadow-2xl shadow-brand-950/40">
            {/* Decorative top bar — looks like a console window */}
            <div className="flex items-center justify-between border-b border-white/[0.06] bg-white/[0.02] px-5 py-3">
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-ink-600" />
                <span className="size-2 rounded-full bg-ink-600" />
                <span className="size-2 rounded-full bg-brand-400/80" />
              </div>
              <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-400">
                <span className="size-1.5 animate-pulse rounded-full bg-signal-400" />
                <span>kron.console / live</span>
              </div>
              <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-400">
                tr-1 · eu-w · ap-s
              </div>
            </div>

            {/* Card body */}
            <div className="relative bg-ink-950/60 p-8 md:p-12">
              {/* Subtle grid */}
              <div className="absolute inset-0 bg-grid-sm opacity-30" aria-hidden />
              {/* Scanning beam */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-brand-400/[0.08] to-transparent" />

              <div className="relative grid gap-8 md:grid-cols-3">
                <FeatureMini
                  icon={<Lock className="size-5" />}
                  badge="01"
                  title={locale === 'en' ? 'Zero-Trust Architecture' : 'Sıfır Güven Mimarisi'}
                  desc={
                    locale === 'en'
                      ? 'Verify every request — internal and external — with continuous identity validation.'
                      : 'Sürekli kimlik doğrulamayla her isteği — içeriden ve dışarıdan — doğrulayın.'
                  }
                />
                <FeatureMini
                  icon={<Sparkles className="size-5" />}
                  badge="02"
                  title={locale === 'en' ? 'AI-Powered Detection' : 'Yapay Zeka Destekli Tespit'}
                  desc={
                    locale === 'en'
                      ? 'Surface anomalies in privileged sessions before they escalate to breaches.'
                      : 'Ayrıcalıklı oturumlardaki anomalileri ihlale dönüşmeden önce ortaya çıkarın.'
                  }
                />
                <FeatureMini
                  icon={<Shield className="size-5" />}
                  badge="03"
                  title={locale === 'en' ? 'Compliance Ready' : 'Uyumluluğa Hazır'}
                  desc={
                    locale === 'en'
                      ? 'Out-of-the-box ISO 27001, PCI-DSS, SOX, KVKK and GDPR reporting.'
                      : 'Hazır ISO 27001, PCI-DSS, SOX, KVKK ve GDPR raporlama.'
                  }
                />
              </div>

              {/* Live telemetry strip */}
              <div className="relative mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.02] sm:grid-cols-4">
                {[
                  { v: '1,524', l: locale === 'en' ? 'Sessions / hr' : 'Oturum / sa', icon: Activity },
                  { v: '99.99%', l: locale === 'en' ? 'Uptime SLA' : 'Hizmet SLA', icon: Zap },
                  { v: '0', l: locale === 'en' ? 'Critical alerts' : 'Kritik uyarı', icon: Shield },
                  { v: '24/7', l: locale === 'en' ? 'SOC coverage' : 'SOC kapsamı', icon: Lock },
                ].map(({ v, l, icon: Icon }) => (
                  <div key={l} className="flex items-center gap-3 bg-ink-950/50 px-4 py-3.5">
                    <Icon className="size-4 flex-shrink-0 text-brand-300" />
                    <div className="min-w-0">
                      <div className="truncate font-mono text-sm font-semibold text-white tabular-nums">
                        {v}
                      </div>
                      <div className="truncate text-[10.5px] uppercase tracking-wider text-ink-400">
                        {l}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function FeatureMini({
  icon,
  badge,
  title,
  desc,
}: {
  icon: React.ReactNode;
  badge: string;
  title: string;
  desc: string;
}) {
  return (
    <div className="group relative">
      <div className="mb-5 flex items-center justify-between">
        <div className="relative inline-flex size-11 items-center justify-center rounded-xl bg-brand-400/[0.08] text-brand-300 ring-1 ring-inset ring-brand-400/20 transition-all duration-500 group-hover:bg-brand-400/[0.14] group-hover:text-brand-200 group-hover:ring-brand-400/40">
          {icon}
          <span className="absolute -inset-0.5 rounded-xl opacity-0 ring-1 ring-brand-400/40 transition-opacity duration-500 group-hover:opacity-100 group-hover:animate-pulse-ring" />
        </div>
        <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-ink-500">{badge}</span>
      </div>
      <h3 className="text-base font-semibold text-white tracking-tight">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-300">{desc}</p>
      <ArrowUpRight className="absolute right-0 top-0 size-4 text-ink-600 opacity-0 transition-all duration-500 group-hover:right-1 group-hover:opacity-100" />
    </div>
  );
}
