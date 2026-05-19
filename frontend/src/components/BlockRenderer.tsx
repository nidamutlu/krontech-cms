'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, Sparkles, BarChart3, HelpCircle, Megaphone } from 'lucide-react';
import type { ContentBlock } from '../lib/types';
import { Button } from './ui/Button';

export function BlockRenderer({ blocks }: { blocks: ContentBlock[] }) {
    if (!blocks || blocks.length === 0) return null;
    return (
        <>
            {blocks.map((block, i) => (
                <BlockNode key={i} block={block} index={i} />
            ))}
        </>
    );
}

function BlockNode({ block }: { block: ContentBlock; index: number }) {
    switch (block.type) {
        case 'hero':
            return (
                <section className="relative isolate overflow-hidden pt-28 pb-12 md:pt-36 md:pb-16">
                    <div className="absolute inset-0 -z-10 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_70%)]" />
                    <div className="absolute inset-0 -z-10 bg-radial-fade" />
                    <div className="absolute left-1/2 top-0 -z-10 h-[500px] w-[1100px] -translate-x-1/2 rounded-full bg-brand-500/15 blur-[140px]" />
                    <div className="container-wide mx-auto max-w-4xl text-center">
                        {block.eyebrow && (
                            <div className="eyebrow mx-auto">
                                <Sparkles className="size-3 text-brand-400" />
                                <span>{block.eyebrow}</span>
                            </div>
                        )}
                        <h1 className="mt-7 font-display text-[2.25rem] font-bold leading-[1.1] tracking-tight text-balance sm:text-4xl md:text-5xl lg:text-[3.5rem]">
                            <span className="gradient-text-electric">{block.title}</span>
                        </h1>
                        {block.subtitle && (
                            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-muted)] md:text-lg text-balance">
                                {block.subtitle}
                            </p>
                        )}
                        {block.cta && (
                            <div className="mt-10">
                                <Button href={block.cta.href} size="lg" icon>{block.cta.label}</Button>
                            </div>
                        )}
                    </div>
                </section>
            );

        case 'features':
            return (
                <section className="py-20 md:py-24">
                    <div className="container-wide">
                        <div className="mx-auto max-w-2xl text-center">
                            <div className="eyebrow mx-auto">
                                <CheckCircle2 className="size-3 text-brand-400" />
                                <span>Features</span>
                            </div>
                            <h2 className="mt-6 font-display text-3xl font-bold tracking-tight text-[var(--text-strong)] md:text-4xl">
                                <span className="gradient-text">{block.title}</span>
                            </h2>
                        </div>
                        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {block.items.map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: '-50px' }}
                                    transition={{ duration: 0.55, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                                    className="group relative overflow-hidden rounded-2xl border border-[var(--border-soft)] bg-[var(--surface-card)] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-brand-500/40 hover:bg-brand-500/[0.04] hairline-top"
                                >
                                    <div className="flex items-start justify-between">
                                        <div className="inline-flex size-11 items-center justify-center rounded-xl bg-brand-400/[0.08] text-brand-300 ring-1 ring-inset ring-brand-400/25 transition-all duration-500 group-hover:bg-brand-400/[0.16] group-hover:scale-110">
                                            <CheckCircle2 className="size-5" />
                                        </div>
                                        <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                                            {String(i + 1).padStart(2, '0')}
                                        </span>
                                    </div>
                                    <h3 className="mt-5 font-display text-lg font-semibold text-[var(--text-strong)] tracking-tight">
                                        {item.title}
                                    </h3>
                                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">{item.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>
            );

        case 'stats':
            return (
                <section className="pt-12 pb-20 md:pt-16 md:pb-24">
                    <div className="container-wide">
                        <div className="mx-auto max-w-2xl text-center">
                            <div className="eyebrow mx-auto">
                                <BarChart3 className="size-3 text-brand-400" />
                                <span>By the numbers</span>
                            </div>
                            {block.title && (
                                <h2 className="mt-6 font-display text-3xl font-bold tracking-tight text-[var(--text-strong)] md:text-4xl">
                                    <span className="gradient-text">{block.title}</span>
                                </h2>
                            )}
                        </div>
                        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-[var(--border-soft)] bg-[var(--surface-card)] sm:grid-cols-2 lg:grid-cols-4">
                            {block.items.map((s, i) => (
                                <motion.div
                                    key={s.label}
                                    initial={{ opacity: 0, y: 16 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.55, delay: i * 0.07 }}
                                    className="group relative overflow-hidden bg-[var(--surface-page)] p-8 text-center transition-all duration-500 hover:bg-brand-400/[0.04]"
                                >
                                    <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-400/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                                    <div className="font-display text-5xl font-bold tracking-tight gradient-text md:text-6xl">
                                        {s.value}
                                    </div>
                                    <div className="mt-3 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--text-muted)]">
                                        {s.label}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>
            );

        case 'faq':
            return (
                <section className="py-20 md:py-24">
                    <div className="container-wide mx-auto max-w-3xl">
                        <div className="text-center">
                            <div className="eyebrow mx-auto">
                                <HelpCircle className="size-3 text-brand-400" />
                                <span>FAQ</span>
                            </div>
                            <h2 className="mt-6 font-display text-3xl font-bold tracking-tight text-[var(--text-strong)] md:text-4xl">
                                <span className="gradient-text">{block.title}</span>
                            </h2>
                        </div>
                        <div className="mt-12 space-y-3">
                            {block.items.map((item, i) => (
                                <details
                                    key={i}
                                    className="group rounded-xl border border-[var(--border-soft)] bg-[var(--surface-card)] px-6 py-5 transition-all open:border-brand-400/30 open:bg-brand-400/[0.04] hover:bg-[var(--surface-raised)]"
                                >
                                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-medium text-[var(--text-strong)]">
                                        <span>{item.question}</span>
                                        <ArrowRight className="size-5 flex-shrink-0 text-brand-300 transition-transform group-open:rotate-90" />
                                    </summary>
                                    <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">{item.answer}</p>
                                </details>
                            ))}
                        </div>
                    </div>
                </section>
            );

        case 'cta':
            return (
                <section className="py-20 md:py-24">
                    <div className="container-wide">
                        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 to-brand-900 px-8 py-16 text-center md:px-16 md:py-20">
                            <div className="absolute -right-24 -top-24 size-[24rem] rounded-full bg-white/[0.05] blur-[120px]" aria-hidden />
                            <div className="relative inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-white/90">
                                <Megaphone className="size-3" />
                                <span>Get started</span>
                            </div>
                            <h2 className="relative mt-6 font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
                                {block.title}
                            </h2>
                            {block.description && (
                                <p className="relative mx-auto mt-5 max-w-xl text-white/80">{block.description}</p>
                            )}
                            <div className="relative mt-10">
                                <Button
                                    href={block.cta.href}
                                    size="lg"
                                    icon
                                    className="!bg-white !text-brand-800 hover:!bg-white/90"
                                >
                                    {block.cta.label}
                                </Button>
                            </div>
                        </div>
                    </div>
                </section>
            );

        case 'richText':
            return (
                <section className="py-16">
                    <div className="container-wide mx-auto max-w-3xl">
                        <div className="prose-kron" dangerouslySetInnerHTML={{ __html: block.html }} />
                    </div>
                </section>
            );

        default:
            return null;
    }
}
