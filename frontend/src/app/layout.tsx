import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
    title: { default: 'Kron — Telecom & Cybersecurity Technologies', template: '%s | Kron' },
    description:
        'Kron adds value to your business with cutting-edge software products in telecom and cybersecurity technologies.',
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
    openGraph: {
        type: 'website',
        siteName: 'Kron Technologies',
        images: [
            {
                url: '/kron-logo.png',
                width: 1200,
                height: 630,
                alt: 'Kron Technologies',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Kron — Telecom & Cybersecurity Technologies',
        images: ['/kron-logo.png'],
    },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" suppressHydrationWarning>
        <head>
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
            <link
                href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Sora:wght@500;600;700;800&display=swap"
                rel="stylesheet"
            />
            <meta name="theme-color" content="#06080d" />
        </head>
        <body>{children}</body>
        </html>
    );
}
