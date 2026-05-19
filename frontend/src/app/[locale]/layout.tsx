import { notFound } from 'next/navigation';
import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';
import { AnnouncementBar } from '../../components/AnnouncementBar';
import { isLocale, type Locale, locales } from '../../i18n';

export function generateStaticParams() {
    return locales.map((locale) => ({ locale }));
}

export default function LocaleLayout({
                                         children,
                                         params,
                                     }: {
    children: React.ReactNode;
    params: { locale: string };
}) {
    if (!isLocale(params.locale)) {
        notFound();
    }

    const locale = params.locale as Locale;

    return (
        <>
            <AnnouncementBar locale={locale} />
            <Header locale={locale} />
            <main className="min-h-screen">
                {children}
            </main>
            <Footer locale={locale} />
        </>
    );
}