import type { Metadata } from 'next';
import { Sparkles, BookOpen, Heart, Globe2, BarChart3, Users, Lightbulb, Compass, MessageCircle, Flame, Shield, BadgeCheck } from 'lucide-react';
import type { Locale } from '../../../i18n';
import { t } from '../../../lib/dictionaries';
import { Button } from '../../../components/ui/Button';
import { WorldMap } from '../../../components/WorldMap';
import { AboutHeroVisual } from '../../../components/AboutHeroVisual';

export const revalidate = 3600;

export async function generateMetadata({
                                           params,
                                       }: { params: { locale: Locale } }): Promise<Metadata> {
    const tr = t(params.locale);
    return {
        title: tr.about.title,
        description: tr.about.subtitle,
        alternates: {
            canonical: `/${params.locale}/about`,
            languages: { en: '/en/about', tr: '/tr/about' },
        },
        openGraph: {
            title: tr.about.title,
            description: tr.about.subtitle,
            type: 'website',
        },
    };
}

const ICON_MAP: Record<string, React.ReactNode> = {
    users: <Users className="size-5" strokeWidth={1.75} />,
    lightbulb: <Lightbulb className="size-5" strokeWidth={1.75} />,
    compass: <Compass className="size-5" strokeWidth={1.75} />,
    'message-circle': <MessageCircle className="size-5" strokeWidth={1.75} />,
    flame: <Flame className="size-5" strokeWidth={1.75} />,
    shield: <Shield className="size-5" strokeWidth={1.75} />,
    'badge-check': <BadgeCheck className="size-5" strokeWidth={1.75} />,
};

export default function AboutPage({ params }: { params: { locale: Locale } }) {
    const locale = params.locale;
    const tr = t(locale);
    const about = tr.about;

    return (
        <>
            {/* HERO */}
            <section className="relative isolate overflow-hidden border-b border-[var(--border-soft)] bg-[var(--surface-raised)] pt-24 pb-20 md:pt-28 md:pb-24">
                <div
                    className="absolute inset-0 -z-20 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_70%)]"
                    aria-hidden
                />
                <div
                    className="absolute left-1/2 top-0 -z-20 h-[420px] w-[1100px] -translate-x-1/2 rounded-full bg-brand-500/[0.05] blur-[120px]"
                    aria-hidden
                />

                <div className="container-wide relative">
                    <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
                        <div className="text-center lg:text-left">
                            <div className="eyebrow">
                                <Sparkles className="size-3 text-brand-400" />
                                <span>{about.eyebrow}</span>
                            </div>

                            <h1 className="mt-7 font-display text-4xl font-bold leading-[1.08] tracking-tight text-balance sm:text-5xl md:text-[3.25rem]">
                                <span className="gradient-text-electric">{about.title}</span>
                            </h1>

                            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-muted)] md:text-lg text-balance lg:mx-0 mx-auto">
                                {about.subtitle}
                            </p>

                            <div className="mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                                <Button href={`/${locale}/contact`} variant="primary" size="lg" icon>
                                    {about.ctaPrimary}
                                </Button>
                                <Button href={`/${locale}/products`} variant="secondary" size="lg">
                                    {about.ctaSecondary}
                                </Button>
                            </div>
                        </div>

                        <div className="relative">
                            <AboutHeroVisual locale={locale} />
                        </div>
                    </div>
                </div>
            </section>

            {/* STORY */}
            <section className="relative py-24 md:py-28">
                <div className="container-wide">
                    <div className="grid gap-16 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
                        <div className="lg:sticky lg:top-28 lg:self-start">
                            <div className="eyebrow">
                                <BookOpen className="size-3 text-brand-400" />
                                <span>{about.storyEyebrow}</span>
                            </div>
                            <h2 className="mt-6 font-display text-3xl font-bold tracking-tight text-[var(--text-strong)] md:text-4xl">
                                <span className="gradient-text">{about.storyTitle}</span>
                            </h2>

                            <ol className="mt-10 space-y-0">
                                {about.timeline.map((item, i) => (
                                    <li key={item.year} className="relative flex gap-4 pb-7 last:pb-0">
                                        {i < about.timeline.length - 1 && (
                                            <div className="absolute left-[7px] top-4 h-full w-px bg-gradient-to-b from-brand-400/40 to-brand-400/0" aria-hidden />
                                        )}
                                        <div className="relative z-10 mt-1 flex size-[15px] flex-shrink-0 items-center justify-center rounded-full bg-brand-500 ring-4 ring-brand-400/15">
                                            <div className="size-1.5 rounded-full bg-white" />
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-300">
                                                {item.year}
                                            </div>
                                            <div className="mt-1 text-sm font-medium text-[var(--text-strong)]">
                                                {item.label}
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ol>
                        </div>

                        <div className="prose prose-base max-w-none">
                            <p className="text-lg leading-relaxed text-[var(--text-body)] first-letter:font-display first-letter:text-5xl first-letter:font-bold first-letter:text-brand-500 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none">
                                {about.storyBody1}
                            </p>
                            <p className="mt-6 text-base leading-relaxed text-[var(--text-muted)]">
                                {about.storyBody2}
                            </p>
                            <p className="mt-6 text-base leading-relaxed text-[var(--text-muted)]">
                                {about.storyBody3}
                            </p>

                            <div className="mt-10 relative rounded-2xl border border-[var(--border-soft)] bg-[var(--surface-card)] p-7 md:p-8">
                                <div className="absolute -top-3 left-7 inline-flex items-center gap-1.5 rounded-full border border-[var(--border-soft)] bg-[var(--surface-page)] px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-brand-300">
                                    <span className="size-1 rounded-full bg-brand-400" />
                                    {locale === 'en' ? 'Mission' : 'Misyon'}
                                </div>
                                <p className="font-display text-lg italic leading-snug text-[var(--text-strong)] md:text-xl">
                                    {locale === 'en'
                                        ? 'To make mission-critical systems resilient against every threat — known and unknown — without compromising the speed of business.'
                                        : 'Kritik öneme sahip sistemleri, iş hızından ödün vermeden, bilinen ve bilinmeyen her tehdide karşı dayanıklı kılmak.'}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* VALUES */}
            <section className="relative border-y border-[var(--border-soft)] bg-[var(--surface-raised)] py-24 md:py-28">
                <div
                    className="absolute inset-0 -z-10 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_70%)]"
                    aria-hidden
                />
                <div className="container-wide">
                    <div className="mx-auto max-w-2xl text-center">
                        <div className="eyebrow mx-auto">
                            <Heart className="size-3 text-brand-400" />
                            <span>{about.valuesEyebrow}</span>
                        </div>
                        <h2 className="mt-6 font-display text-3xl font-bold tracking-tight text-[var(--text-strong)] md:text-4xl">
                            <span className="gradient-text">{about.valuesTitle}</span>
                        </h2>
                        <p className="mt-5 text-base text-[var(--text-muted)] md:text-lg">
                            {about.valuesSubtitle}
                        </p>
                    </div>

                    <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {about.values.map((value, i) => (
                            <div
                                key={value.title}
                                className="group relative overflow-hidden rounded-2xl border border-[var(--border-soft)] bg-[var(--surface-card)] p-6 transition-all duration-500 hover:-translate-y-0.5 hover:border-brand-500/40 hover:bg-brand-500/[0.04] hover:shadow-[0_18px_44px_-26px_rgba(20,42,77,0.22)]"
                            >
                                <div className="absolute right-5 top-5 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--text-muted)] transition-colors group-hover:text-brand-300">
                                    0{i + 1}
                                </div>

                                <div className="inline-flex size-11 items-center justify-center rounded-xl bg-brand-400/[0.08] text-brand-300 ring-1 ring-inset ring-brand-400/25 transition-all duration-500 group-hover:bg-brand-400/[0.16] group-hover:text-brand-200 group-hover:ring-brand-400/50 group-hover:scale-110">
                                    {ICON_MAP[value.icon]}
                                </div>

                                <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-[var(--text-strong)]">
                                    {value.title}
                                </h3>
                                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                                    {value.description}
                                </p>

                                <div className="pointer-events-none absolute -right-12 -bottom-12 size-32 rounded-full bg-brand-400/0 blur-3xl transition-all duration-700 group-hover:bg-brand-400/20" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* OFFICES */}
            <section className="relative py-24 md:py-28">
                <div className="container-wide">
                    <div className="mx-auto max-w-2xl text-center">
                        <div className="eyebrow mx-auto">
                            <Globe2 className="size-3 text-brand-400" />
                            <span>{about.officesEyebrow}</span>
                        </div>
                        <h2 className="mt-6 font-display text-3xl font-bold tracking-tight text-[var(--text-strong)] md:text-4xl">
                            <span className="gradient-text">{about.officesTitle}</span>
                        </h2>
                        <p className="mt-5 text-base text-[var(--text-muted)] md:text-lg">
                            {about.officesSubtitle}
                        </p>
                    </div>

                    <div className="mt-14">
                        <WorldMap offices={about.offices} />
                    </div>
                </div>
            </section>

            {/* STATS */}
            <section className="relative border-t border-[var(--border-soft)] bg-[var(--surface-raised)] py-24 md:py-28">
                <div
                    className="absolute inset-0 -z-10 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_70%)]"
                    aria-hidden
                />
                <div className="container-wide">
                    <div className="mx-auto max-w-2xl text-center">
                        <div className="eyebrow mx-auto">
                            <BarChart3 className="size-3 text-brand-400" />
                            <span>{about.statsEyebrow}</span>
                        </div>
                        <h2 className="mt-6 font-display text-3xl font-bold tracking-tight text-[var(--text-strong)] md:text-4xl">
                            <span className="gradient-text">{about.statsTitle}</span>
                        </h2>
                    </div>

                    <div className="mx-auto mt-14 grid max-w-5xl gap-px overflow-hidden rounded-2xl border border-[var(--border-soft)] bg-[var(--border-soft)] shadow-[0_1px_2px_rgba(20,42,77,0.04),0_18px_44px_-26px_rgba(20,42,77,0.20)] sm:grid-cols-2 lg:grid-cols-4">
                        {about.statsItems.map((stat, i) => (
                            <div key={stat.label} className="group relative bg-[var(--surface-card)] p-8 text-center transition-all duration-500 hover:bg-brand-400/[0.04]">
                                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-400/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                                <div className="font-display text-4xl font-bold tracking-tight gradient-text md:text-5xl">
                                    {stat.value}
                                </div>
                                <div className="mt-3 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--text-muted)]">
                                    {stat.label}
                                </div>
                                <div className="absolute right-4 top-4 font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-600">
                                    0{i + 1}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="relative py-24 md:py-28">
                <div className="container-wide">
                    <div className="relative overflow-hidden rounded-3xl border border-[var(--border-soft)] bg-gradient-to-br from-brand-800 via-brand-700 to-brand-800 p-10 md:p-16">
                        <div className="absolute inset-0 -z-10 bg-grid opacity-20 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_70%)]" aria-hidden />
                        <div className="absolute -right-20 -top-20 size-80 rounded-full bg-brand-400/20 blur-3xl" aria-hidden />
                        <div className="absolute -left-20 -bottom-20 size-80 rounded-full bg-brand-500/20 blur-3xl" aria-hidden />

                        <div className="relative mx-auto max-w-3xl text-center">
                            <h2 className="font-display text-3xl font-bold tracking-tight text-white md:text-4xl text-balance">
                                {about.ctaTitle}
                            </h2>
                            <p className="mt-5 text-base leading-relaxed text-white/80 md:text-lg text-balance">
                                {about.ctaSubtitle}
                            </p>
                            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                                <Button href={`/${locale}/contact`} variant="primary" size="lg" icon>
                                    {about.ctaButton}
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}