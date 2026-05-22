'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';
import type { Locale } from '../i18n';
import { t } from '../lib/dictionaries';
import { Button } from './ui/Button';

interface HeroProps {
    locale: Locale;
}

export function Hero({ locale }: HeroProps) {
    const tr = t(locale);

    const orbitLabels = ['AAA', 'TLMP', 'DDM', 'DAM', 'IPDR'];

    const counters: { value: number; suffix: string; label: string }[] = [
        { value: 18, suffix: '+', label: locale === 'tr' ? 'Yıllık deneyim' : 'Years of experience' },
        { value: 35, suffix: '+', label: locale === 'tr' ? 'Ülke' : 'Countries' },
        { value: 200, suffix: '+', label: locale === 'tr' ? 'İş ortağı' : 'Partners' },
        { value: 1500, suffix: '+', label: locale === 'tr' ? 'Kurulum' : 'Deployments' },
    ];

    return (
        <section className="relative isolate overflow-hidden border-b border-[var(--border-soft)] bg-[var(--surface-raised)] pt-24 pb-20 md:pt-28 md:pb-24">
            <div
                className="absolute inset-0 -z-20 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_70%)]"
                aria-hidden
            />
            <div
                className="absolute left-1/2 top-0 -z-20 h-[420px] w-[1100px] -translate-x-1/2 rounded-full bg-brand-500/[0.05] blur-[120px]"
                aria-hidden
            />
            <div className="hero-beam hero-beam-1" aria-hidden />
            <div className="hero-beam hero-beam-2" aria-hidden />

            <div className="container-wide relative">
                <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className="text-center lg:text-left"
                    >
                        <div className="eyebrow">
                            <span className="eyebrow-dot" />
                            <span>{tr.hero.eyebrow}</span>
                        </div>

                        <h1 className="mt-7 font-display text-4xl font-bold leading-[1.08] tracking-tight text-balance sm:text-5xl md:text-[3.25rem]">
                            <span className="gradient-text-electric">{tr.hero.title}</span>
                        </h1>

                        <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-muted)] md:text-lg text-balance lg:mx-0 mx-auto">
                            {tr.hero.subtitle}
                        </p>

                        <div className="mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                            <Button href={`/${locale}/products`} variant="primary" size="lg" icon>
                                {tr.hero.ctaPrimary}
                            </Button>
                            <Button href={`/${locale}/contact`} variant="secondary" size="lg">
                                {tr.hero.ctaSecondary}
                            </Button>
                        </div>

                        <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-sm text-[var(--text-muted)] lg:justify-start">
                            {tr.hero.kpis.map((kpi) => (
                                <li key={kpi} className="flex items-center gap-2">
                                    <CheckCircle2 className="size-4 text-brand-600" />
                                    <span>{kpi}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="relative mx-auto aspect-square w-full max-w-[540px]"
                    >
                        <ProductOrbit labels={orbitLabels} locale={locale} />
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="mx-auto mt-14 grid max-w-5xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[var(--border-soft)] bg-[var(--border-soft)] shadow-[0_1px_2px_rgba(20,42,77,0.04),0_18px_44px_-26px_rgba(20,42,77,0.20)] sm:grid-cols-4"
                >
                    {counters.map((c) => (
                        <CounterCell key={c.label} value={c.value} suffix={c.suffix} label={c.label} />
                    ))}
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="mx-auto mt-6 grid max-w-5xl gap-px overflow-hidden rounded-2xl border border-[var(--border-soft)] bg-[var(--border-soft)] shadow-[0_1px_2px_rgba(20,42,77,0.04),0_18px_44px_-26px_rgba(20,42,77,0.20)] sm:grid-cols-3"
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

function CounterCell({
                         value,
                         suffix,
                         label,
                     }: {
    value: number;
    suffix: string;
    label: string;
}) {
    const [display, setDisplay] = useState(0);
    const ref = useRef<HTMLDivElement | null>(null);
    const started = useRef(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !started.current) {
                    started.current = true;
                    const duration = 1400;
                    const start = performance.now();
                    const tick = (now: number) => {
                        const t = Math.min(1, (now - start) / duration);
                        const eased = 1 - Math.pow(1 - t, 3);
                        setDisplay(Math.round(eased * value));
                        if (t < 1) requestAnimationFrame(tick);
                    };
                    requestAnimationFrame(tick);
                }
            },
            { threshold: 0.4 },
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, [value]);

    return (
        <div ref={ref} className="bg-[var(--surface-card)] p-6 text-center">
            <div className="font-display text-3xl font-bold tracking-tight text-[var(--text-strong)] md:text-4xl">
                {display.toLocaleString()}
                <span className="text-brand-600">{suffix}</span>
            </div>
            <div className="mt-1.5 text-xs font-medium uppercase tracking-widest text-[var(--text-muted)]">
                {label}
            </div>
        </div>
    );
}

/** Orbital product diagram with rotating rings, pulsing satellites, and curved category labels. */
function ProductOrbit({ labels, locale }: { labels: string[]; locale: Locale }) {
    const VB = 560;
    const CENTER = 280;
    const RING_OUTER = 180;
    const RING_MID = 135;
    const RING_INNER = 95;

    const [hovered, setHovered] = useState<number | null>(null);

    const satellites = labels.map((label, i) => {
        const angle = (i / labels.length) * Math.PI * 2 - Math.PI / 2;
        const x = CENTER + Math.cos(angle) * RING_OUTER;
        const y = CENTER + Math.sin(angle) * RING_OUTER;
        return { label, x, y, i, angle };
    });

    // Ambient sparkles around the orbit
    const sparkles = Array.from({ length: 22 }, (_, i) => {
        const seed = (i * 9301 + 49297) % 233280;
        const a = (seed / 233280) * Math.PI * 2;
        const r = RING_OUTER + 18 + ((seed * 7) % 50);
        return {
            x: CENTER + Math.cos(a) * r,
            y: CENTER + Math.sin(a) * r,
            delay: (i * 0.35) % 5,
            size: 1 + (i % 3) * 0.7,
        };
    });

    const topArcId = 'arcTop';
    const bottomArcId = 'arcBottom';

    return (
        <div className="relative h-full w-full">
            <div
                className="absolute inset-[10%] -z-10 rounded-full bg-brand-500/[0.10] blur-3xl"
                aria-hidden
            />
            <div
                className="absolute inset-[28%] -z-10 rounded-full bg-brand-400/[0.15] blur-2xl"
                aria-hidden
            />

            <svg
                viewBox={`0 0 ${VB} ${VB}`}
                className="h-full w-full"
                role="img"
                aria-label="Kron product ecosystem"
            >
                <defs>
                    <radialGradient id="coreFill" cx="50%" cy="40%" r="65%">
                        <stop offset="0%" stopColor="#4b89d4" stopOpacity="1" />
                        <stop offset="55%" stopColor="#2e63ab" stopOpacity="1" />
                        <stop offset="100%" stopColor="#152a4d" stopOpacity="1" />
                    </radialGradient>
                    <radialGradient id="coreHighlight" cx="50%" cy="30%" r="40%">
                        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
                        <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                    </radialGradient>
                    <linearGradient id="ringStroke" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#2e63ab" stopOpacity="0.55" />
                        <stop offset="50%" stopColor="#2e63ab" stopOpacity="0.20" />
                        <stop offset="100%" stopColor="#2e63ab" stopOpacity="0.55" />
                    </linearGradient>
                    <linearGradient id="ringStrokeMid" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#2e63ab" stopOpacity="0.30" />
                        <stop offset="100%" stopColor="#2e63ab" stopOpacity="0.12" />
                    </linearGradient>
                    <linearGradient id="tracerStroke" gradientUnits="userSpaceOnUse" x1={CENTER} y1={CENTER - RING_OUTER} x2={CENTER} y2={CENTER + RING_OUTER}>
                        <stop offset="0%" stopColor="#22d3ee" stopOpacity="0" />
                        <stop offset="35%" stopColor="#3b82f6" stopOpacity="0.65" />
                        <stop offset="60%" stopColor="#2e63ab" stopOpacity="1" />
                        <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
                    </linearGradient>
                    <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur stdDeviation="4" />
                    </filter>
                    <filter id="coreShadow" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur stdDeviation="8" result="b" />
                        <feOffset dy="6" result="o" />
                        <feComposite in="o" in2="SourceAlpha" operator="in" />
                        <feFlood floodColor="#1a3460" floodOpacity="0.35" />
                        <feComposite in2="o" operator="in" />
                        <feMerge>
                            <feMergeNode />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>

                    <path
                        id={topArcId}
                        d={`M ${CENTER - RING_MID} ${CENTER} A ${RING_MID} ${RING_MID} 0 0 1 ${CENTER + RING_MID} ${CENTER}`}
                        fill="none"
                    />
                    <path
                        id={bottomArcId}
                        d={`M ${CENTER + RING_MID} ${CENTER} A ${RING_MID} ${RING_MID} 0 0 1 ${CENTER - RING_MID} ${CENTER}`}
                        fill="none"
                    />
                </defs>

                <g aria-hidden>
                    {sparkles.map((s, i) => (
                        <circle
                            key={`sp-${i}`}
                            cx={s.x}
                            cy={s.y}
                            r={s.size}
                            fill="#2e63ab"
                            opacity="0.55"
                            className="hero-sparkle"
                            style={{ animationDelay: `${s.delay}s` }}
                        />
                    ))}
                </g>

                {/* Outer dashed ring — slow rotation */}
                <g className="orbit-rotate-slow">
                    <circle
                        cx={CENTER}
                        cy={CENTER}
                        r={RING_OUTER}
                        fill="none"
                        stroke="url(#ringStroke)"
                        strokeWidth={1.5}
                        strokeDasharray="5 7"
                    />
                </g>

                {/* Tracer arc — opposite direction, glowing */}
                <g className="orbit-rotate-fast-reverse">
                    <circle
                        cx={CENTER}
                        cy={CENTER}
                        r={RING_OUTER}
                        fill="none"
                        stroke="url(#tracerStroke)"
                        strokeWidth={3}
                        strokeDasharray={`${Math.PI * RING_OUTER * 0.22} ${Math.PI * RING_OUTER * 2}`}
                        strokeLinecap="round"
                        filter="url(#softGlow)"
                    />
                </g>

                <circle
                    cx={CENTER}
                    cy={CENTER}
                    r={RING_MID}
                    fill="none"
                    stroke="url(#ringStrokeMid)"
                    strokeWidth={1}
                />

                <circle
                    cx={CENTER}
                    cy={CENTER}
                    r={RING_INNER}
                    fill="none"
                    stroke="rgba(46, 99, 171, 0.30)"
                    strokeWidth={1.25}
                />

                <text
                    fill="rgba(26, 52, 96, 0.55)"
                    style={{
                        fontFamily: 'JetBrains Mono, ui-monospace, monospace',
                        fontSize: '9.5px',
                        fontWeight: 600,
                        letterSpacing: '0.22em',
                        textTransform: 'uppercase',
                    }}
                >
                    <textPath href={`#${topArcId}`} startOffset="50%" textAnchor="middle">
                        {locale === 'tr' ? 'Kimlik ve Erişim Yönetimi' : 'Identity & Access Management'}
                    </textPath>
                </text>
                <text
                    fill="rgba(26, 52, 96, 0.55)"
                    style={{
                        fontFamily: 'JetBrains Mono, ui-monospace, monospace',
                        fontSize: '9.5px',
                        fontWeight: 600,
                        letterSpacing: '0.22em',
                        textTransform: 'uppercase',
                    }}
                >
                    <textPath href={`#${bottomArcId}`} startOffset="50%" textAnchor="middle">
                        {locale === 'tr' ? 'Veri Güvenliği ve Yönetimi' : 'Data Security & Data Management'}
                    </textPath>
                </text>

                {satellites.map((s) => {
                    const innerX = CENTER + Math.cos(s.angle) * RING_INNER;
                    const innerY = CENTER + Math.sin(s.angle) * RING_INNER;
                    return (
                        <line
                            key={`line-${s.i}`}
                            x1={s.x}
                            y1={s.y}
                            x2={innerX}
                            y2={innerY}
                            stroke="rgba(46, 99, 171, 0.35)"
                            strokeWidth={1.25}
                            strokeDasharray="2 3"
                        />
                    );
                })}

                {/* Core */}
                <g filter="url(#coreShadow)">
                    <circle cx={CENTER} cy={CENTER} r={82} fill="url(#coreFill)" />
                </g>
                <circle
                    cx={CENTER}
                    cy={CENTER}
                    r={82}
                    fill="url(#coreHighlight)"
                />
                <circle
                    cx={CENTER}
                    cy={CENTER}
                    r={82}
                    fill="none"
                    stroke="rgba(255,255,255,0.30)"
                    strokeWidth={1.5}
                />
                <circle
                    cx={CENTER}
                    cy={CENTER}
                    r={82}
                    fill="none"
                    stroke="rgba(46, 99, 171, 0.55)"
                    strokeWidth={2}
                    className="hero-core-pulse"
                />
                <circle
                    cx={CENTER}
                    cy={CENTER}
                    r={82}
                    fill="none"
                    stroke="rgba(46, 99, 171, 0.35)"
                    strokeWidth={1.5}
                    className="hero-core-pulse"
                    style={{ animationDelay: '1.4s' }}
                />

                <text
                    x={CENTER}
                    y={CENTER - 6}
                    textAnchor="middle"
                    fill="#ffffff"
                    style={{
                        fontFamily: 'Sora, Inter, system-ui, sans-serif',
                        fontSize: '28px',
                        fontWeight: 700,
                        letterSpacing: '-0.025em',
                    }}
                >
                    Kron
                </text>
                <text
                    x={CENTER}
                    y={CENTER + 22}
                    textAnchor="middle"
                    fill="rgba(255,255,255,0.85)"
                    style={{
                        fontFamily: 'JetBrains Mono, ui-monospace, monospace',
                        fontSize: '11.5px',
                        fontWeight: 600,
                        letterSpacing: '0.24em',
                    }}
                >
                    PAM
                </text>

                {satellites.map((s) => {
                    const isHovered = hovered === s.i;
                    return (
                        <g
                            key={s.label}
                            onMouseEnter={() => setHovered(s.i)}
                            onMouseLeave={() => setHovered(null)}
                            style={{ cursor: 'pointer' }}
                        >
                            {isHovered && (
                                <circle
                                    cx={s.x}
                                    cy={s.y}
                                    r={18}
                                    fill="#2e63ab"
                                    opacity="0.30"
                                    filter="url(#softGlow)"
                                />
                            )}
                            <circle
                                cx={s.x}
                                cy={s.y}
                                r={8}
                                fill="#2e63ab"
                                opacity="0.40"
                                className="hero-sat-pulse"
                                style={{ animationDelay: `${s.i * 0.6}s` }}
                            />
                            <circle
                                cx={s.x}
                                cy={s.y}
                                r={isHovered ? 9.5 : 8}
                                fill="#ffffff"
                                stroke="#2e63ab"
                                strokeWidth={2.5}
                                style={{ transition: 'r 0.2s ease-out' }}
                            />
                            <SatelliteLabel
                                x={s.x}
                                y={s.y}
                                text={s.label}
                                center={CENTER}
                                emphasized={isHovered}
                            />
                        </g>
                    );
                })}
            </svg>
        </div>
    );
}

function SatelliteLabel({
                            x,
                            y,
                            text,
                            center,
                            emphasized,
                        }: {
    x: number;
    y: number;
    text: string;
    center: number;
    emphasized?: boolean;
}) {
    const padding = 12;
    const charWidth = 8;
    const width = Math.max(56, text.length * charWidth + padding * 2);
    const height = 28;

    const dx = x - center;
    const dy = y - center;
    const len = Math.sqrt(dx * dx + dy * dy) || 1;
    const offset = 28;
    const labelX = x + (dx / len) * offset;
    const labelY = y + (dy / len) * offset;

    return (
        <g
            transform={`translate(${labelX - width / 2}, ${labelY - height / 2})`}
            style={{ transition: 'all 0.2s ease-out' }}
        >
            <rect
                width={width}
                height={height}
                rx={14}
                fill="#1a3460"
                opacity="0.10"
                transform="translate(0, 2)"
            />
            <rect
                width={width}
                height={height}
                rx={14}
                fill="#ffffff"
                stroke={emphasized ? '#2e63ab' : 'rgba(20, 42, 77, 0.18)'}
                strokeWidth={emphasized ? 2 : 1.25}
                style={{ transition: 'stroke 0.2s ease-out' }}
            />
            <text
                x={width / 2}
                y={height / 2 + 4.5}
                textAnchor="middle"
                style={{
                    fontFamily: 'JetBrains Mono, ui-monospace, monospace',
                    fontSize: '12px',
                    fontWeight: 700,
                    fill: emphasized ? '#0e1c34' : '#1a3460',
                    letterSpacing: '0.08em',
                }}
            >
                {text}
            </text>
        </g>
    );
}