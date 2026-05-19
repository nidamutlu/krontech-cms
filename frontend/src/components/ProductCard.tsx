'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, Shield, Server, Database, EyeOff, Activity, FileText } from 'lucide-react';
import type { Product } from '../lib/types';
import type { Locale } from '../i18n';
import { t } from '../lib/dictionaries';

const ICONS: Record<string, React.ReactNode> = {
  shield: <Shield className="size-6" strokeWidth={1.6} />,
  server: <Server className="size-6" strokeWidth={1.6} />,
  pipeline: <Activity className="size-6" strokeWidth={1.6} />,
  database: <Database className="size-6" strokeWidth={1.6} />,
  mask: <EyeOff className="size-6" strokeWidth={1.6} />,
  log: <FileText className="size-6" strokeWidth={1.6} />,
};

interface ProductCardProps {
  product: Product;
  locale: Locale;
  index?: number;
}

export function ProductCard({ product, locale, index = 0 }: ProductCardProps) {
  const tr = t(locale);
  const content = product.translations[locale] ?? product.translations.en;
  if (!content) return null;
  const icon = ICONS[product.iconKey] ?? ICONS.shield;
  const productCode = String(product.slug).slice(0, 3).toUpperCase();

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.55, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link
        href={`/${locale}/products/${product.slug}`}
        className="group relative block h-full overflow-hidden rounded-2xl border border-[var(--border-soft)] bg-[var(--surface-card)] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-brand-500/40 hover:bg-brand-500/[0.04] hover:shadow-[0_18px_44px_-26px_rgba(20,42,77,0.22)] corner-brackets hairline-top"
      >
        {/* Corner glow on hover */}
        <div className="pointer-events-none absolute -right-16 -top-16 size-44 rounded-full bg-brand-400/0 blur-3xl transition-all duration-700 group-hover:bg-brand-400/20" />

        <div className="relative">
          {/* Top row: icon + product code + arrow */}
          <div className="mb-6 flex items-start justify-between">
            <div className="relative inline-flex size-12 items-center justify-center rounded-xl bg-brand-400/[0.08] text-brand-300 ring-1 ring-inset ring-brand-400/25 transition-all duration-500 group-hover:bg-brand-400/[0.16] group-hover:text-brand-200 group-hover:ring-brand-400/50 group-hover:scale-110">
              {icon}
            </div>
            <div className="flex flex-col items-end gap-2">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[var(--text-muted)] transition-colors group-hover:text-brand-300">
                {productCode}-{String(index + 1).padStart(2, '0')}
              </span>
              <ArrowUpRight className="size-5 text-[var(--text-muted)] transition-all duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-300" />
            </div>
          </div>

          {/* Category */}
          {product.category && (
            <div className="mb-2 flex items-center gap-2 font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-brand-300/80">
              <span className="size-1 rounded-full bg-brand-400" />
              {product.category}
            </div>
          )}

          {/* Name */}
          <h3 className="font-display text-xl font-semibold text-[var(--text-strong)] tracking-tight transition-colors group-hover:text-[var(--text-strong)]">
            {content.name}
          </h3>

          {/* Description */}
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
            {content.shortDescription}
          </p>

          {/* Features */}
          {content.features?.length > 0 && (
            <ul className="mt-6 space-y-2.5 border-t border-[var(--border-soft)] pt-5">
              {content.features.slice(0, 4).map((feat) => (
                <li key={feat} className="flex items-start gap-2.5 text-sm text-[var(--text-muted)]">
                  <span className="mt-1.5 inline-block size-1 flex-shrink-0 rounded-full bg-brand-400 ring-2 ring-brand-400/20" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          )}

          {/* CTA */}
          <div className="mt-7 inline-flex items-center gap-1 text-sm font-medium text-brand-300 transition-all duration-300 group-hover:gap-2.5 group-hover:text-brand-200">
            {tr.sections.learnMore}
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-12" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
