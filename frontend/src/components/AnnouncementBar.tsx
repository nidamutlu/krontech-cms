import Link from 'next/link';
import { ArrowRight, Award } from 'lucide-react';
import type { Locale } from '../i18n';

interface Props {
    locale: Locale;
}

export function AnnouncementBar({ locale }: Props) {
    const message =
        locale === 'en'
            ? 'Kron recognized as a Leader in 3 categories by KuppingerCole Analysts'
            : 'Kron, KuppingerCole Analistleri tarafından 3 kategoride Lider olarak tanındı';
    const cta = locale === 'en' ? 'Read report' : 'Raporu okuyun';

    return (
        <div className="relative isolate overflow-hidden bg-ink-950">
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink-950 via-brand-950 to-ink-950" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-transparent via-brand-500/15 to-transparent" />
            {/* Hairline bottom */}
            <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brand-400/40 to-transparent" />

            <div className="container-wide flex h-10 items-center justify-center gap-4 text-xs font-medium text-white sm:text-sm">
                <div className="flex min-w-0 items-center gap-2.5">
                    <span className="relative inline-flex size-4 flex-shrink-0 items-center justify-center">
                        <span className="absolute inset-0 rounded-full bg-brand-400/40 blur-sm" />
                        <Award className="relative size-3.5 text-brand-300" strokeWidth={2} />
                    </span>
                    <span className="truncate text-ink-100">{message}</span>
                </div>
                <Link
                    href={`/${locale}/resources`}
                    className="group hidden items-center gap-1 whitespace-nowrap border-l border-white/15 pl-4 font-semibold text-brand-200 transition-all hover:gap-1.5 hover:text-white sm:inline-flex"
                >
                    {cta}
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
            </div>
        </div>
    );
}
