'use client';

import { motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { MapPin, Building2 } from 'lucide-react';

interface Office {
    city: string;
    country: string;
    role: string;
    lat: number;
    lng: number;
}

interface WorldMapProps {
    offices?: readonly Office[];
}

const DEFAULT_OFFICES: readonly Office[] = [
    { city: 'New Jersey', country: 'United States', role: 'Global HQ', lat: 40.0583, lng: -74.4057 },
    { city: 'İstanbul', country: 'Türkiye', role: 'Engineering', lat: 41.0082, lng: 28.9784 },
    { city: 'Ankara', country: 'Türkiye', role: 'R&D Center', lat: 39.9334, lng: 32.8597 },
    { city: 'İzmir', country: 'Türkiye', role: 'Office', lat: 38.4192, lng: 27.1287 },
];

const MAP_W = 1000;
const MAP_H = 500;

// Equirectangular projection: lng [-180,180] → [0,1000], lat [90,-60] → [0,500]
function project(lat: number, lng: number) {
    const x = ((lng + 180) / 360) * MAP_W;
    const y = ((90 - lat) / 150) * MAP_H;
    return { x, y };
}

const DEPLOYMENT_COORDS: { lat: number; lng: number }[] = [
    { lat: 39.93, lng: 32.86 },  // Türkiye
    { lat: 40.06, lng: -74.41 }, // USA
    { lat: 51.51, lng: -0.13 },  // UK
    { lat: 52.52, lng: 13.40 },  // Germany
    { lat: 48.86, lng: 2.35 },   // France
    { lat: 41.90, lng: 12.50 },  // Italy
    { lat: 40.42, lng: -3.70 },  // Spain
    { lat: 52.37, lng: 4.90 },   // Netherlands
    { lat: 47.50, lng: 19.04 },  // Hungary
    { lat: 44.43, lng: 26.10 },  // Romania
    { lat: 42.70, lng: 23.32 },  // Bulgaria
    { lat: 50.07, lng: 14.43 },  // Czechia
    { lat: 52.23, lng: 21.01 },  // Poland
    { lat: 25.20, lng: 55.27 },  // UAE
    { lat: 24.71, lng: 46.68 },  // Saudi Arabia
    { lat: 33.51, lng: 36.29 },  // Syria area
    { lat: 30.04, lng: 31.24 },  // Egypt
    { lat: -33.92, lng: 18.42 }, // South Africa
    { lat: 6.52, lng: 3.38 },    // Nigeria
    { lat: -1.29, lng: 36.82 },  // Kenya
    { lat: 28.61, lng: 77.21 },  // India
    { lat: 1.35, lng: 103.82 },  // Singapore
    { lat: 3.14, lng: 101.69 },  // Malaysia
    { lat: 14.60, lng: 120.98 }, // Philippines
    { lat: -6.21, lng: 106.85 }, // Indonesia
    { lat: 13.75, lng: 100.50 }, // Thailand
    { lat: 21.03, lng: 105.85 }, // Vietnam
    { lat: 35.69, lng: 139.69 }, // Japan
    { lat: 37.57, lng: 126.98 }, // Korea
    { lat: 19.43, lng: -99.13 }, // Mexico
    { lat: -23.55, lng: -46.63 },// Brazil
    { lat: -34.60, lng: -58.38 },// Argentina
    { lat: 45.42, lng: -75.69 }, // Canada
    { lat: -33.87, lng: 151.21 },// Australia
    { lat: -36.85, lng: 174.76 },// New Zealand
    { lat: 55.75, lng: 37.62 },  // Russia
    { lat: 50.45, lng: 30.52 },  // Ukraine
    { lat: 41.32, lng: 19.82 },  // Albania
];

export function WorldMap({ offices = DEFAULT_OFFICES }: WorldMapProps) {
    const [hovered, setHovered] = useState<number | null>(null);

    const officePoints = useMemo(
        () => offices.map((o) => ({ ...o, ...project(o.lat, o.lng) })),
        [offices],
    );

    const deploymentPoints = useMemo(
        () => DEPLOYMENT_COORDS.map((d) => project(d.lat, d.lng)),
        [],
    );

    const hq = officePoints.find((o) => o.role === 'Global HQ' || o.city === 'New Jersey');

    return (
        <div className="relative w-full overflow-hidden rounded-3xl border border-[#dbe7f5] bg-gradient-to-br from-[#f8fbff] via-white to-[#eef5ff] shadow-[0_28px_90px_-70px_rgba(20,42,77,0.45)]">
            {/* Top-left stat bar */}
            <div className="absolute left-6 top-6 z-10 flex flex-wrap items-center gap-2 sm:gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#dbe7f5] bg-white/90 px-3 py-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#1268f3] backdrop-blur">
                    <Building2 className="size-3" />
                    {offices.length} OFFICES
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#dbe7f5] bg-white/90 px-3 py-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#1a3460] backdrop-blur">
                    <MapPin className="size-3" />
                    35+ COUNTRIES
                </span>
            </div>

            {/* Top-right rev label */}
            <div className="absolute right-6 top-6 z-10 font-mono text-[10px] uppercase tracking-[0.22em] text-[#61748c]">
                GLOBAL · REV. 2026
            </div>

            {/* Background grid */}
            <div
                className="pointer-events-none absolute inset-0 opacity-50"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(46,99,171,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(46,99,171,0.04) 1px, transparent 1px)',
                    backgroundSize: '46px 46px',
                }}
            />

            {/* Soft glow */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2e63ab]/[0.07] blur-[80px]" />

            {/* Map SVG */}
            <div className="relative px-6 pb-6 pt-20 md:px-10">
                <svg
                    viewBox={`0 0 ${MAP_W} ${MAP_H}`}
                    className="mx-auto h-auto w-full max-w-[1180px]"
                    role="img"
                    aria-label="Kron global office and deployment map"
                >
                    <defs>
                        <radialGradient id="pinGlow" cx="50%" cy="50%" r="50%">
                            <stop offset="0%" stopColor="#1268f3" stopOpacity="0.6" />
                            <stop offset="60%" stopColor="#1268f3" stopOpacity="0.15" />
                            <stop offset="100%" stopColor="#1268f3" stopOpacity="0" />
                        </radialGradient>

                        <linearGradient id="routeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#1268f3" stopOpacity="0.1" />
                            <stop offset="50%" stopColor="#1268f3" stopOpacity="0.75" />
                            <stop offset="100%" stopColor="#1268f3" stopOpacity="0.1" />
                        </linearGradient>

                        <filter id="pinShadow" x="-100%" y="-100%" width="300%" height="300%">
                            <feGaussianBlur stdDeviation="6" />
                        </filter>
                    </defs>

                    {/* === DOTTED CONTINENTS === */}
                    <g fill="#b6cce8" opacity="0.85">
                        {DOTTED_CONTINENTS.map((dot, i) => (
                            <circle key={i} cx={dot.x} cy={dot.y} r="1.6" />
                        ))}
                    </g>

                    {/* === DEPLOYMENT DOTS (35+) === */}
                    {deploymentPoints.map((d, i) => (
                        <g key={`dep-${i}`}>
                            <circle
                                cx={d.x}
                                cy={d.y}
                                r="6"
                                fill="url(#pinGlow)"
                                className="wm-pulse-slow"
                                style={{ animationDelay: `${(i % 8) * 0.4}s` }}
                            />
                            <circle cx={d.x} cy={d.y} r="2.5" fill="#1268f3" opacity="0.65" />
                            <circle cx={d.x} cy={d.y} r="1.2" fill="#ffffff" opacity="0.95" />
                        </g>
                    ))}

                    {/* === ROUTES FROM HQ === */}
                    {hq &&
                        officePoints
                            .filter((o) => o.city !== hq.city)
                            .map((o) => {
                                // Quadratic curve: midpoint lifted upward
                                const mx = (hq.x + o.x) / 2;
                                const my = Math.min(hq.y, o.y) - 60;
                                return (
                                    <g key={`route-${o.city}`}>
                                        <path
                                            d={`M ${hq.x} ${hq.y} Q ${mx} ${my} ${o.x} ${o.y}`}
                                            fill="none"
                                            stroke="url(#routeGrad)"
                                            strokeWidth="1.5"
                                            strokeDasharray="6 8"
                                            className="wm-flow"
                                        />
                                    </g>
                                );
                            })}

                    {/* === OFFICE PINS === */}
                    {officePoints.map((o, i) => {
                        const isHovered = hovered === i;
                        const isHq = o.role === 'Global HQ' || o.city === 'New Jersey';
                        return (
                            <g
                                key={o.city}
                                onMouseEnter={() => setHovered(i)}
                                onMouseLeave={() => setHovered(null)}
                                style={{ cursor: 'pointer' }}
                            >
                                {/* Outer pulse glow */}
                                <circle
                                    cx={o.x}
                                    cy={o.y}
                                    r={isHovered ? 32 : 24}
                                    fill="url(#pinGlow)"
                                    filter="url(#pinShadow)"
                                    className="wm-pulse"
                                />
                                {/* Outer pulse ring */}
                                <circle
                                    cx={o.x}
                                    cy={o.y}
                                    r="10"
                                    fill="none"
                                    stroke="#1268f3"
                                    strokeWidth="1.5"
                                    opacity="0.5"
                                    className="wm-ring-pulse"
                                />
                                {/* Pin body */}
                                <circle
                                    cx={o.x}
                                    cy={o.y}
                                    r={isHq ? 9 : 7}
                                    fill="#1268f3"
                                    stroke="#ffffff"
                                    strokeWidth="2"
                                />
                                {/* Pin core */}
                                <circle cx={o.x} cy={o.y} r={isHq ? 3 : 2.5} fill="#ffffff" />
                                {/* HQ star marker */}
                                {isHq && (
                                    <circle
                                        cx={o.x}
                                        cy={o.y - 16}
                                        r="3"
                                        fill="#ffd84d"
                                        stroke="#1a3460"
                                        strokeWidth="0.75"
                                    />
                                )}
                            </g>
                        );
                    })}
                </svg>
            </div>

            {/* Office cards grid — below map, never overlapping */}
            <div className="relative border-t border-[#dbe7f5]/70 bg-white/40 px-6 py-6 backdrop-blur md:px-10">
                <div className="mx-auto grid max-w-[1140px] gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {officePoints.map((o, i) => {
                        const isHq = o.role === 'Global HQ' || o.city === 'New Jersey';
                        return (
                            <motion.div
                                key={o.city}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.45, delay: i * 0.06 }}
                                onMouseEnter={() => setHovered(i)}
                                onMouseLeave={() => setHovered(null)}
                                className={`group relative overflow-hidden rounded-2xl border bg-white/95 p-4 transition-all duration-300 ${
                                    hovered === i
                                        ? 'border-[#1268f3]/60 shadow-[0_22px_55px_-38px_rgba(18,104,243,0.55)] -translate-y-0.5'
                                        : 'border-[#dbe7f5] hover:border-[#1268f3]/40'
                                }`}
                            >
                                {/* Office number */}
                                <div className="absolute right-3 top-3 font-mono text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#9eb0c8]">
                                    {String(i + 1).padStart(2, '0')}
                                </div>

                                <div className="flex items-start gap-3">
                                    <div
                                        className={`flex size-10 flex-shrink-0 items-center justify-center rounded-xl transition-colors ${
                                            isHq
                                                ? 'bg-[#1268f3] text-white'
                                                : 'bg-[#edf5ff] text-[#1268f3]'
                                        }`}
                                    >
                                        <MapPin className="size-4" strokeWidth={2.25} />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <div className="flex items-center gap-1.5">
                                            <div className="font-mono text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#1268f3]/80">
                                                {o.role}
                                            </div>
                                            {isHq && (
                                                <span className="inline-flex items-center rounded-sm bg-[#ffd84d]/30 px-1 py-px font-mono text-[8px] font-bold uppercase tracking-wider text-[#856700]">
                                                    HQ
                                                </span>
                                            )}
                                        </div>
                                        <div className="mt-0.5 font-display text-[15px] font-bold leading-tight text-[#10213f]">
                                            {o.city}
                                        </div>
                                        <div className="mt-0.5 text-[11.5px] font-medium text-[#61748c]">
                                            {o.country}
                                        </div>
                                    </div>
                                </div>

                                {/* Coordinate footer */}
                                <div className="mt-3 border-t border-[#dbe7f5]/60 pt-2 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#9eb0c8]">
                                    {o.lat.toFixed(2)}° {o.lat >= 0 ? 'N' : 'S'} ·{' '}
                                    {Math.abs(o.lng).toFixed(2)}° {o.lng >= 0 ? 'E' : 'W'}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>

            <style jsx>{`
                :global(.wm-pulse) {
                    animation: wmPulse 3s ease-in-out infinite;
                    transform-origin: center;
                    transform-box: fill-box;
                }
                :global(.wm-pulse-slow) {
                    animation: wmPulse 4.5s ease-in-out infinite;
                    transform-origin: center;
                    transform-box: fill-box;
                }
                :global(.wm-ring-pulse) {
                    animation: wmRingPulse 2.6s ease-out infinite;
                    transform-origin: center;
                    transform-box: fill-box;
                }
                :global(.wm-flow) {
                    animation: wmFlow 2.5s linear infinite;
                }
                @keyframes wmPulse {
                    0%, 100% { opacity: 0.5; transform: scale(0.95); }
                    50% { opacity: 1; transform: scale(1.15); }
                }
                @keyframes wmRingPulse {
                    0% { opacity: 0.7; transform: scale(0.6); }
                    100% { opacity: 0; transform: scale(2.6); }
                }
                @keyframes wmFlow {
                    from { stroke-dashoffset: 0; }
                    to { stroke-dashoffset: -28; }
                }
                @media (prefers-reduced-motion: reduce) {
                    :global(.wm-pulse),
                    :global(.wm-pulse-slow),
                    :global(.wm-ring-pulse),
                    :global(.wm-flow) {
                        animation: none;
                    }
                }
            `}</style>
        </div>
    );
}

const DOTTED_CONTINENTS: { x: number; y: number }[] = (() => {
    const dots: { x: number; y: number }[] = [];

    // Helper: fills a roughly-defined polygon with a dot grid
    const fillRegion = (
        bounds: { x1: number; y1: number; x2: number; y2: number },
        step: number,
        density: number,
        // Optional mask function — returns true if point should be kept
        mask?: (x: number, y: number) => boolean,
    ) => {
        for (let x = bounds.x1; x <= bounds.x2; x += step) {
            for (let y = bounds.y1; y <= bounds.y2; y += step) {
                const h = Math.abs(Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1;
                if (h > density) continue;
                if (mask && !mask(x, y)) continue;
                dots.push({ x, y });
            }
        }
    };

    // North America (rough trapezoid)
    fillRegion({ x1: 100, y1: 80, x2: 300, y2: 220 }, 7, 0.45, (x, y) => {
        // Left taper (Alaska/Canada west)
        if (x < 140 && y > 140) return false;
        // Right taper (east coast curve)
        if (x > 280 && y < 110) return false;
        return true;
    });

    // Central America (thin strip)
    fillRegion({ x1: 200, y1: 220, x2: 260, y2: 270 }, 8, 0.5);

    // South America (bulb shape)
    fillRegion({ x1: 240, y1: 270, x2: 340, y2: 430 }, 7, 0.45, (x, y) => {
        // Tapered bottom (Chile/Argentina)
        if (y > 380 && (x < 270 || x > 310)) return false;
        // Left bulge (Brazil)
        if (x > 320 && y < 320) return false;
        return true;
    });

    // Europe (compact)
    fillRegion({ x1: 470, y1: 90, x2: 580, y2: 170 }, 6, 0.42, (x, y) => {
        // Scandinavia top
        if (y < 100 && x < 510) return false;
        // Mediterranean carve
        if (y > 150 && x > 540) return false;
        return true;
    });

    // Africa (egg shape)
    fillRegion({ x1: 470, y1: 170, x2: 600, y2: 360 }, 7, 0.45, (x, y) => {
        // Top-left (Morocco/Sahara) trim
        if (y < 200 && x < 490) return false;
        // Bottom-right taper
        if (y > 320 && x > 570) return false;
        // Bottom tip (South Africa)
        if (y > 340 && (x < 510 || x > 560)) return false;
        return true;
    });

    // Middle East
    fillRegion({ x1: 580, y1: 160, x2: 650, y2: 230 }, 7, 0.45);

    // Asia main (large)
    fillRegion({ x1: 610, y1: 80, x2: 850, y2: 260 }, 7, 0.42, (x, y) => {
        // North Russia top
        if (y < 100 && x > 800) return false;
        // South India peninsula
        if (y > 220 && x < 700) return false;
        return true;
    });

    // India (separate triangle)
    fillRegion({ x1: 670, y1: 200, x2: 720, y2: 260 }, 7, 0.5);

    // Southeast Asia / archipelago
    fillRegion({ x1: 760, y1: 240, x2: 870, y2: 320 }, 7, 0.4, (x, y) => {
        // Scattered islands feel
        const h = Math.abs(Math.sin(x * 5 + y * 7) * 1000) % 1;
        return h > 0.35;
    });

    // Australia
    fillRegion({ x1: 800, y1: 330, x2: 900, y2: 400 }, 7, 0.5, (x, y) => {
        if (y > 380 && (x < 820 || x > 880)) return false;
        return true;
    });

    // Greenland
    fillRegion({ x1: 380, y1: 60, x2: 440, y2: 110 }, 8, 0.5);

    // UK / Ireland
    fillRegion({ x1: 460, y1: 110, x2: 480, y2: 140 }, 6, 0.55);

    // Japan
    fillRegion({ x1: 860, y1: 150, x2: 890, y2: 200 }, 7, 0.55);

    return dots;
})();