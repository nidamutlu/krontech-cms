'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, Clock, Shield, Lock, Database, Cpu, FileText, Activity } from 'lucide-react';
import type { Post } from '../lib/types';
import type { Locale } from '../i18n';

interface BlogCardProps {
  post: Post;
  locale: Locale;
  index?: number;
  variant?: 'default' | 'featured';
}

function getCategoryIcon(category: string) {
  const c = category.toLowerCase();
  if (c.includes('cyber') || c.includes('security') || c.includes('siber')) return Shield;
  if (c.includes('telemetry') || c.includes('telemetri')) return Activity;
  if (c.includes('data') || c.includes('veri')) return Database;
  if (c.includes('pam') || c.includes('access')) return Lock;
  if (c.includes('ai')) return Cpu;
  return FileText;
}

function hashString(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h << 5) - h + str.charCodeAt(i);
  return Math.abs(h);
}

function getCoverGradient(slug: string) {
  const h = hashString(slug);
  // Hue rotation between cyan-ish (170-200) and electric-blue (210-250)
  const variant = h % 3;
  const palettes = [
    // Cyan dominant
    {
      stop1: 'rgba(8, 51, 68, 0.95)',
      stop2: 'rgba(6, 182, 212, 0.55)',
      stop3: 'rgba(103, 232, 249, 0.35)',
      glow: 'rgba(165, 243, 252, 0.45)',
    },
    // Electric blue dominant
    {
      stop1: 'rgba(30, 58, 138, 0.95)',
      stop2: 'rgba(37, 99, 235, 0.55)',
      stop3: 'rgba(96, 165, 250, 0.35)',
      glow: 'rgba(147, 197, 253, 0.45)',
    },
    // Mixed
    {
      stop1: 'rgba(14, 116, 144, 0.92)',
      stop2: 'rgba(29, 78, 216, 0.55)',
      stop3: 'rgba(34, 211, 238, 0.35)',
      glow: 'rgba(34, 211, 238, 0.45)',
    },
  ];
  const palette = palettes[variant];
  const angle = (h % 60) + 110;
  const xPos = 20 + (h % 50);
  const yPos = 15 + ((h >> 3) % 40);
  return { angle, xPos, yPos, ...palette };
}

export function BlogCard({ post, locale, index = 0, variant = 'default' }: BlogCardProps) {
  const content = post.translations[locale] ?? post.translations.en;
  if (!content) return null;

  const date = post.publishedAt ? new Date(post.publishedAt) : new Date(post.createdAt);
  const dateStr = date.toLocaleDateString(locale === 'en' ? 'en-US' : 'tr-TR', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  const CategoryIcon = getCategoryIcon(post.category);
  const cover = getCoverGradient(post.slug);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.55, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      className={variant === 'featured' ? 'md:col-span-2' : ''}
    >
      <Link
        href={`/${locale}/blog/${post.slug}`}
        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.04] to-white/[0.01] transition-all duration-500 hover:-translate-y-1 hover:border-brand-400/30 hover:from-white/[0.06]"
      >
        {/* Cover */}
        <div className="relative aspect-[16/9] overflow-hidden bg-ink-900">
          <div
            className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105"
            style={{
              background: `linear-gradient(${cover.angle}deg, ${cover.stop1} 0%, ${cover.stop2} 55%, ${cover.stop3} 100%)`,
            }}
          />
          <div
            className="absolute inset-0 opacity-70 transition-opacity duration-700 group-hover:opacity-95"
            style={{
              background: `radial-gradient(circle at ${cover.xPos}% ${cover.yPos}%, ${cover.glow}, transparent 55%)`,
            }}
          />
          {/* Grid texture */}
          <div className="absolute inset-0 bg-grid-sm opacity-30 mix-blend-overlay" />
          {/* Scan line */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          {/* Bottom fade */}
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent" />

          {/* Center icon */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative">
              <div className="absolute inset-0 rounded-2xl bg-brand-300/30 blur-2xl transition-all duration-700 group-hover:bg-brand-300/55 group-hover:scale-125" />
              <div className="relative flex size-16 items-center justify-center rounded-2xl border border-white/20 bg-white/[0.08] backdrop-blur-md transition-all duration-500 group-hover:border-white/35 group-hover:bg-white/[0.12] group-hover:scale-110 group-hover:rotate-3">
                <CategoryIcon className="size-7 text-white" strokeWidth={1.5} />
              </div>
            </div>
          </div>

          {/* Category badge */}
          <div className="absolute left-4 top-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-ink-950/70 px-3 py-1 font-mono text-[10.5px] font-medium uppercase tracking-[0.15em] text-white backdrop-blur-md">
              <span className="size-1.5 rounded-full bg-brand-400" />
              {post.category}
            </span>
          </div>

          {/* Reading time badge */}
          {content.readingTime && (
            <div className="absolute right-4 top-4">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-ink-950/70 px-2.5 py-1 font-mono text-[10.5px] text-white backdrop-blur-md">
                <Clock className="size-3" />
                {content.readingTime} min
              </span>
            </div>
          )}
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col p-6">
          <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-400">
            {dateStr}
          </div>

          <h3
            className={`mt-3 font-display font-semibold tracking-tight text-white transition-colors duration-300 group-hover:text-brand-200 ${
              variant === 'featured' ? 'text-2xl md:text-3xl' : 'text-lg leading-snug'
            }`}
          >
            {content.title}
          </h3>
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink-300">
            {content.excerpt}
          </p>

          <div className="mt-auto flex items-center justify-between border-t border-white/[0.05] pt-5 text-sm">
            <span className="text-ink-400">{post.author}</span>
            <span className="inline-flex items-center gap-1 font-medium text-brand-300 transition-all duration-300 group-hover:gap-2 group-hover:text-brand-200">
              {locale === 'en' ? 'Read' : 'Oku'}
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-12" />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
