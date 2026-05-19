'use client';

import { motion } from 'framer-motion';
import { TrendingUp } from 'lucide-react';
import type { Locale } from '../i18n';
import { t } from '../lib/dictionaries';

export function StatsSection({ locale }: { locale: Locale }) {
  const tr = t(locale);
  return (
    <section className="relative py-24 md:py-28">
      {/* Subtle backdrop */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="container-wide">
        <div className="mx-auto max-w-2xl text-center">
          <div className="eyebrow mx-auto">
            <TrendingUp className="size-3 text-brand-400" />
            <span>{locale === 'en' ? 'By the numbers' : 'Rakamlarla'}</span>
          </div>
          <h2 className="mt-6 font-display text-3xl font-bold tracking-tight text-[var(--text-strong)] md:text-4xl">
            <span className="gradient-text">{tr.sections.statsTitle}</span>
          </h2>
          <p className="mt-4 text-[var(--text-muted)]">
            {locale === 'en'
              ? '18 years of engineering, hundreds of mission-critical deployments — measured in trust.'
              : '18 yıllık mühendislik, yüzlerce kritik öneme sahip kurulum — güvenle ölçülen.'}
          </p>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-[var(--border-soft)] bg-[var(--surface-card)] sm:grid-cols-2 lg:grid-cols-4">
          {tr.stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group relative overflow-hidden bg-[var(--surface-page)] p-8 text-center transition-all duration-500 hover:bg-brand-400/[0.04]"
            >
              {/* Top hairline glow on hover */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-400/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              {/* Number */}
              <div className="font-display text-5xl font-bold tracking-tight gradient-text md:text-6xl">
                {stat.value}
              </div>
              {/* Label */}
              <div className="mt-3 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--text-muted)]">
                {stat.label}
              </div>
              {/* Index */}
              <div className="absolute right-4 top-4 font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-600">
                0{i + 1}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
