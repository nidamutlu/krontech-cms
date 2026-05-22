'use client';

import Link from 'next/link';
import Image from 'next/image';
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
  const hasHero = Boolean(product.heroImage);

  return (
      <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.55, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      >
        <Link
            href={`/${locale}/products/${product.slug}`}
            className="group relative block h-full overflow-hidden rounded-2xl border border-[var(--border-soft)] bg-[var(--surface-card)] transition-all duration-500 hover:-translate-y-1 hover:border-brand-500/40 hover:bg-brand-500/[0.04] hover:shadow-[0_18px_44px_-26px_rgba(20,42,77,0.22)]"
        >
          {/* Hero banner — krontech.com style brand-navy block on top */}
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-gradient-to-br from-[#1a3460] to-brand-500">
            {hasHero ? (
                <Image
                    src={product.heroImage}
                    alt={content.name}
                    width={800}
                    height={450}
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
            ) : (
                <div className="flex size-full items-center justify-center text-white/80">
                  <div className="scale-150 opacity-90">{icon}</div>
                </div>
            )}
            {/* Top fade for badge legibility */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-black/15 to-transparent" />
          </div>

          {/* Body */}
          <div className="relative p-7">
            {/* Top row: icon + code + arrow */}
            <div className="mb-5 flex items-start justify-between">
              <div className="relative inline-flex size-11 items-center justify-center rounded-xl bg-brand-400/[0.10] text-brand-700 ring-1 ring-inset ring-brand-400/25 transition-all duration-500 group-hover:bg-brand-400/[0.18] group-hover:ring-brand-400/50 group-hover:scale-110">
                {icon}
              </div>
              <div className="flex flex-col items-end gap-1.5">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[var(--text-muted)] transition-colors group-hover:text-brand-700">
                {productCode}-{String(index + 1).padStart(2, '0')}
              </span>
                <ArrowUpRight className="size-4 text-[var(--text-muted)] transition-all duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-700" />
              </div>
            </div>

            {/* Category */}
            {product.category && (
                <div className="mb-2 flex items-center gap-2 font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-brand-600/90">
                  <span className="size-1 rounded-full bg-brand-500" />
                  {product.category}
                </div>
            )}

            {/* Name */}
            <h3 className="font-display text-xl font-semibold text-[var(--text-strong)] tracking-tight">
              {content.name}
            </h3>

            {/* Description */}
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
              {content.shortDescription}
            </p>

            {/* Features */}
            {content.features?.length > 0 && (
                <ul className="mt-5 space-y-2 border-t border-[var(--border-soft)] pt-4">
                  {content.features.slice(0, 3).map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-[var(--text-muted)]">
                        <span className="mt-1.5 inline-block size-1 flex-shrink-0 rounded-full bg-brand-500 ring-2 ring-brand-500/20" />
                        <span>{feat}</span>
                      </li>
                  ))}
                </ul>
            )}

            {/* CTA */}
            <div className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-brand-700 transition-all duration-300 group-hover:gap-2 group-hover:text-brand-800">
              {tr.sections.learnMore}
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-12" />
            </div>
          </div>
        </Link>
      </motion.div>
  );
}