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
        <div className="relative isolate overflow-hidden bg-brand-800">
            <div className="container-wide flex h-10 items-center justify-center gap-4 text-xs font-medium text-white sm:text-sm">
                <div className="flex min-w-0 items-center gap-2.5">
                    <Award className="size-3.5 flex-shrink-0 text-white/90" strokeWidth={2} />
                    <span className="truncate text-white/95">{message}</span>
                </div>
                <Link
                    href={`/${locale}/resources`}
                    className="group hidden items-center gap-1 whitespace-nowrap border-l border-white/25 pl-4 font-semibold text-white transition-all hover:gap-1.5 sm:inline-flex"
                >
                    {cta}
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
            </div>
        </div>
    );
}
