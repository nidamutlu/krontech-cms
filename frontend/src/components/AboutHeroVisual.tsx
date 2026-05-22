'use client';

import { motion } from 'framer-motion';
import type { Locale } from '../i18n';

interface AboutHeroVisualProps {
    locale: Locale;
}

export function AboutHeroVisual({ locale }: AboutHeroVisualProps) {
    const products = [
        { code: 'PAM', angle: 0 },
        { code: 'AAA', angle: 72 },
        { code: 'TLMP', angle: 144 },
        { code: 'DAM', angle: 216 },
        { code: 'DDM', angle: 288 },
    ];

    const inner = [
        { code: 'IDM', angle: 30 },
        { code: 'AUD', angle: 150 },
        { code: 'IPDR', angle: 270 },
    ];

    const stats = [
        { value: '18', unit: 'YRS', x: 80, y: 100, delay: 0 },
        { value: '35+', unit: 'CTRY', x: 520, y: 110, delay: 0.6 },
        { value: '1500+', unit: 'DEPLOY', x: 500, y: 500, delay: 1.2 },
        { value: '200+', unit: 'ENTERPRISE', x: 60, y: 490, delay: 1.8 },
    ];

    const cx = 300;
    const cy = 300;
    const r1 = 190; // outer orbit
    const r2 = 120; // inner orbit

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative aspect-square w-full max-w-[600px] mx-auto"
        >
            {/* Ambient background glows */}
            <div
                className="pointer-events-none absolute inset-[5%] -z-10 rounded-full bg-brand-500/[0.10] blur-3xl"
                aria-hidden
            />
            <div
                className="pointer-events-none absolute inset-[28%] -z-10 rounded-full bg-brand-400/[0.18] blur-2xl"
                aria-hidden
            />

            <svg
                viewBox="0 0 600 600"
                className="h-full w-full"
                role="img"
                aria-label={locale === 'tr' ? 'Kron platform yörüngesi' : 'Kron platform orbit'}
            >
                <defs>
                    {/* Core gradient — glassmorphic blue */}
                    <radialGradient id="coreOrb" cx="35%" cy="30%" r="80%">
                        <stop offset="0%" stopColor="#e0ecff" />
                        <stop offset="35%" stopColor="#7ba6e0" />
                        <stop offset="70%" stopColor="#2e63ab" />
                        <stop offset="100%" stopColor="#152a4d" />
                    </radialGradient>

                    {/* Highlight on core */}
                    <radialGradient id="coreHighlight" cx="35%" cy="25%" r="40%">
                        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
                        <stop offset="60%" stopColor="#ffffff" stopOpacity="0.10" />
                        <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                    </radialGradient>

                    {/* Pulse rings */}
                    <radialGradient id="pulseGlow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#4b89d4" stopOpacity="0.55" />
                        <stop offset="60%" stopColor="#2e63ab" stopOpacity="0.15" />
                        <stop offset="100%" stopColor="#2e63ab" stopOpacity="0" />
                    </radialGradient>

                    {/* Subtle grid */}
                    <pattern id="hvGrid" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
                        <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(46, 99, 171, 0.07)" strokeWidth="0.5" />
                    </pattern>

                    {/* Tracer gradient — for the rotating arc highlight */}
                    <linearGradient id="tracerArc" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#4b89d4" stopOpacity="0" />
                        <stop offset="50%" stopColor="#4b89d4" stopOpacity="0.85" />
                        <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
                    </linearGradient>

                    {/* Drop shadow for core */}
                    <filter id="coreShadow" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur in="SourceAlpha" stdDeviation="6" />
                        <feOffset dx="0" dy="6" result="offsetblur" />
                        <feComponentTransfer>
                            <feFuncA type="linear" slope="0.35" />
                        </feComponentTransfer>
                        <feMerge>
                            <feMergeNode />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                {/* Background grid */}
                <rect width="600" height="600" fill="url(#hvGrid)" />

                {/* Blueprint corner brackets — kept as a subtle engineering hint */}
                <g stroke="rgba(46, 99, 171, 0.35)" strokeWidth="1.5" fill="none">
                    <path d="M 20 40 L 20 20 L 40 20" />
                    <path d="M 560 20 L 580 20 L 580 40" />
                    <path d="M 20 560 L 20 580 L 40 580" />
                    <path d="M 560 580 L 580 580 L 580 560" />
                </g>

                {/* Outermost soft glow */}
                <circle cx={cx} cy={cy} r={r1 + 40} fill="url(#pulseGlow)" />

                {/* === OUTER ORBIT === */}
                <g>
                    {/* Static outer ring */}
                    <circle
                        cx={cx}
                        cy={cy}
                        r={r1}
                        fill="none"
                        stroke="rgba(46, 99, 171, 0.32)"
                        strokeWidth="1"
                        strokeDasharray="3 5"
                    />
                    {/* Slow rotating outer ring — solid arc */}
                    <g className="hv-rotate-slow" style={{ transformOrigin: `${cx}px ${cy}px` }}>
                        <circle
                            cx={cx}
                            cy={cy}
                            r={r1}
                            fill="none"
                            stroke="rgba(46, 99, 171, 0.45)"
                            strokeWidth="1.5"
                            strokeDasharray="50 600"
                        />
                    </g>
                    {/* Fast tracer arc — reverse */}
                    <g className="hv-rotate-fast-rev" style={{ transformOrigin: `${cx}px ${cy}px` }}>
                        <path
                            d={`M ${cx + r1} ${cy} A ${r1} ${r1} 0 0 1 ${cx} ${cy - r1}`}
                            fill="none"
                            stroke="url(#tracerArc)"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                        />
                    </g>
                </g>

                {/* === INNER ORBIT === */}
                <g>
                    <circle
                        cx={cx}
                        cy={cy}
                        r={r2}
                        fill="none"
                        stroke="rgba(46, 99, 171, 0.25)"
                        strokeWidth="1"
                        strokeDasharray="2 4"
                    />
                    <g className="hv-rotate-med-rev" style={{ transformOrigin: `${cx}px ${cy}px` }}>
                        <circle
                            cx={cx}
                            cy={cy}
                            r={r2}
                            fill="none"
                            stroke="rgba(75, 137, 212, 0.55)"
                            strokeWidth="1.25"
                            strokeDasharray="30 380"
                        />
                    </g>
                </g>

                {/* === OUTER PRODUCT NODES === */}
                {products.map((p) => {
                    const rad = (p.angle * Math.PI) / 180;
                    const x = cx + r1 * Math.cos(rad);
                    const y = cy + r1 * Math.sin(rad);
                    return (
                        <g key={p.code} className="hv-node-fade-in">
                            {/* Connection spoke (subtle) */}
                            <line
                                x1={cx}
                                y1={cy}
                                x2={x}
                                y2={y}
                                stroke="rgba(46, 99, 171, 0.18)"
                                strokeWidth="0.75"
                                strokeDasharray="2 4"
                            />
                            {/* Outer halo */}
                            <circle
                                cx={x}
                                cy={y}
                                r="18"
                                fill="rgba(75, 137, 212, 0.12)"
                                className="hv-pulse"
                            />
                            {/* Node card */}
                            <g transform={`translate(${x - 28}, ${y - 14})`}>
                                <rect
                                    width="56"
                                    height="28"
                                    rx="8"
                                    fill="#ffffff"
                                    stroke="rgba(46, 99, 171, 0.55)"
                                    strokeWidth="1.25"
                                />
                                <text
                                    x="28"
                                    y="19"
                                    textAnchor="middle"
                                    style={{
                                        fontFamily: 'JetBrains Mono, ui-monospace, monospace',
                                        fontSize: '11px',
                                        fontWeight: 700,
                                        fill: '#1a3460',
                                        letterSpacing: '0.12em',
                                    }}
                                >
                                    {p.code}
                                </text>
                            </g>
                        </g>
                    );
                })}

                {/* === INNER PRODUCT NODES === */}
                {inner.map((p) => {
                    const rad = (p.angle * Math.PI) / 180;
                    const x = cx + r2 * Math.cos(rad);
                    const y = cy + r2 * Math.sin(rad);
                    return (
                        <g key={p.code}>
                            <circle
                                cx={x}
                                cy={y}
                                r="13"
                                fill="rgba(255, 255, 255, 0.85)"
                                stroke="rgba(46, 99, 171, 0.7)"
                                strokeWidth="1.25"
                            />
                            <text
                                x={x}
                                y={y + 3}
                                textAnchor="middle"
                                style={{
                                    fontFamily: 'JetBrains Mono, ui-monospace, monospace',
                                    fontSize: '8px',
                                    fontWeight: 700,
                                    fill: '#2e63ab',
                                    letterSpacing: '0.1em',
                                }}
                            >
                                {p.code}
                            </text>
                        </g>
                    );
                })}

                {/* === CORE === */}
                <g filter="url(#coreShadow)">
                    {/* Outer pulse rings */}
                    <circle
                        cx={cx}
                        cy={cy}
                        r="78"
                        fill="none"
                        stroke="rgba(75, 137, 212, 0.4)"
                        strokeWidth="1"
                        className="hv-ring-pulse"
                    />
                    <circle
                        cx={cx}
                        cy={cy}
                        r="92"
                        fill="none"
                        stroke="rgba(75, 137, 212, 0.25)"
                        strokeWidth="1"
                        className="hv-ring-pulse"
                        style={{ animationDelay: '1.5s' }}
                    />

                    {/* Main orb */}
                    <circle cx={cx} cy={cy} r="68" fill="url(#coreOrb)" />
                    {/* Glass highlight */}
                    <circle cx={cx} cy={cy} r="68" fill="url(#coreHighlight)" />
                    {/* Edge stroke */}
                    <circle
                        cx={cx}
                        cy={cy}
                        r="68"
                        fill="none"
                        stroke="rgba(255, 255, 255, 0.4)"
                        strokeWidth="1.25"
                    />

                    {/* Inner ring */}
                    <circle
                        cx={cx}
                        cy={cy}
                        r="48"
                        fill="none"
                        stroke="rgba(255, 255, 255, 0.25)"
                        strokeWidth="0.75"
                        strokeDasharray="2 3"
                    />

                    {/* KRON text */}
                    <text
                        x={cx}
                        y={cy - 4}
                        textAnchor="middle"
                        style={{
                            fontFamily: 'system-ui, sans-serif',
                            fontSize: '22px',
                            fontWeight: 800,
                            fill: '#ffffff',
                            letterSpacing: '0.05em',
                        }}
                    >
                        KRON
                    </text>
                    <text
                        x={cx}
                        y={cy + 14}
                        textAnchor="middle"
                        style={{
                            fontFamily: 'JetBrains Mono, ui-monospace, monospace',
                            fontSize: '8.5px',
                            fontWeight: 600,
                            fill: 'rgba(255, 255, 255, 0.7)',
                            letterSpacing: '0.28em',
                        }}
                    >
                        PLATFORM
                    </text>

                    {/* Subtle dot accent */}
                    <circle cx={cx} cy={cy + 26} r="2" fill="rgba(255, 255, 255, 0.5)" />
                </g>

                {/* === FLOATING STATS BADGES === */}
                {stats.map((s) => (
                    <g key={s.value} className="hv-float" style={{ animationDelay: `${s.delay}s` }}>
                        <g transform={`translate(${s.x}, ${s.y})`}>
                            <rect
                                x="-32"
                                y="-18"
                                width="64"
                                height="36"
                                rx="10"
                                fill="rgba(255, 255, 255, 0.92)"
                                stroke="rgba(46, 99, 171, 0.4)"
                                strokeWidth="1"
                            />
                            <text
                                x="0"
                                y="-2"
                                textAnchor="middle"
                                style={{
                                    fontFamily: 'system-ui, sans-serif',
                                    fontSize: '14px',
                                    fontWeight: 800,
                                    fill: '#1a3460',
                                }}
                            >
                                {s.value}
                            </text>
                            <text
                                x="0"
                                y="11"
                                textAnchor="middle"
                                style={{
                                    fontFamily: 'JetBrains Mono, ui-monospace, monospace',
                                    fontSize: '7.5px',
                                    fontWeight: 700,
                                    fill: '#2e63ab',
                                    letterSpacing: '0.18em',
                                }}
                            >
                                {s.unit}
                            </text>
                        </g>
                    </g>
                ))}

                {/* === SPARKLES === */}
                <g fill="rgba(75, 137, 212, 0.65)">
                    {[
                        { x: 150, y: 200, r: 1.4, d: 0 },
                        { x: 450, y: 180, r: 1.5, d: 1.2 },
                        { x: 130, y: 380, r: 1.3, d: 2.4 },
                        { x: 470, y: 400, r: 1.4, d: 0.6 },
                        { x: 250, y: 130, r: 1.2, d: 1.8 },
                        { x: 350, y: 460, r: 1.6, d: 0.3 },
                        { x: 200, y: 450, r: 1.3, d: 2.1 },
                        { x: 400, y: 240, r: 1.1, d: 1.5 },
                    ].map((s, i) => (
                        <circle
                            key={i}
                            cx={s.x}
                            cy={s.y}
                            r={s.r}
                            className="hv-sparkle"
                            style={{ animationDelay: `${s.d}s` }}
                        />
                    ))}
                </g>

                {/* Top label strip (kept minimal) */}
                <text
                    x="50"
                    y="42"
                    style={{
                        fontFamily: 'JetBrains Mono, ui-monospace, monospace',
                        fontSize: '9px',
                        fontWeight: 600,
                        fill: 'rgba(26, 52, 96, 0.55)',
                        letterSpacing: '0.22em',
                    }}
                >
                    KRON · UNIFIED SECURITY PLATFORM
                </text>
                <text
                    x="550"
                    y="42"
                    textAnchor="end"
                    style={{
                        fontFamily: 'JetBrains Mono, ui-monospace, monospace',
                        fontSize: '9px',
                        fontWeight: 600,
                        fill: 'rgba(26, 52, 96, 0.55)',
                        letterSpacing: '0.22em',
                    }}
                >
                    REV. 2026
                </text>
                <line x1="50" y1="50" x2="550" y2="50" stroke="rgba(46, 99, 171, 0.25)" strokeWidth="0.5" />

                <line x1="50" y1="550" x2="550" y2="550" stroke="rgba(46, 99, 171, 0.25)" strokeWidth="0.5" />
                <text
                    x="50"
                    y="568"
                    style={{
                        fontFamily: 'JetBrains Mono, ui-monospace, monospace',
                        fontSize: '8.5px',
                        fontWeight: 500,
                        fill: 'rgba(26, 52, 96, 0.5)',
                        letterSpacing: '0.18em',
                    }}
                >
                    ISTANBUL · TR · 41.0082° N
                </text>
                <text
                    x="550"
                    y="568"
                    textAnchor="end"
                    style={{
                        fontFamily: 'JetBrains Mono, ui-monospace, monospace',
                        fontSize: '8.5px',
                        fontWeight: 500,
                        fill: 'rgba(26, 52, 96, 0.5)',
                        letterSpacing: '0.18em',
                    }}
                >
                    EST. 2007
                </text>
            </svg>

            <style jsx>{`
                :global(.hv-rotate-slow) {
                    animation: hvRot 60s linear infinite;
                }
                :global(.hv-rotate-med-rev) {
                    animation: hvRotRev 35s linear infinite;
                }
                :global(.hv-rotate-fast-rev) {
                    animation: hvRotRev 12s linear infinite;
                }
                :global(.hv-pulse) {
                    animation: hvPulse 3s ease-in-out infinite;
                    transform-origin: center;
                    transform-box: fill-box;
                }
                :global(.hv-ring-pulse) {
                    animation: hvRingPulse 3s ease-out infinite;
                    transform-origin: center;
                    transform-box: fill-box;
                }
                :global(.hv-float) {
                    animation: hvFloat 5s ease-in-out infinite;
                }
                :global(.hv-sparkle) {
                    animation: hvSparkle 4s ease-in-out infinite;
                }
                :global(.hv-node-fade-in) {
                    animation: hvFadeIn 0.8s ease-out both;
                }
                @keyframes hvRot {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                @keyframes hvRotRev {
                    from { transform: rotate(360deg); }
                    to { transform: rotate(0deg); }
                }
                @keyframes hvPulse {
                    0%, 100% { opacity: 0.5; transform: scale(1); }
                    50% { opacity: 1; transform: scale(1.15); }
                }
                @keyframes hvRingPulse {
                    0% { opacity: 0.6; transform: scale(1); }
                    100% { opacity: 0; transform: scale(1.5); }
                }
                @keyframes hvFloat {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-6px); }
                }
                @keyframes hvSparkle {
                    0%, 100% { opacity: 0.2; }
                    50% { opacity: 0.9; }
                }
                @keyframes hvFadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @media (prefers-reduced-motion: reduce) {
                    :global(.hv-rotate-slow),
                    :global(.hv-rotate-med-rev),
                    :global(.hv-rotate-fast-rev),
                    :global(.hv-pulse),
                    :global(.hv-ring-pulse),
                    :global(.hv-float),
                    :global(.hv-sparkle) {
                        animation: none;
                    }
                }
            `}</style>
        </motion.div>
    );
}