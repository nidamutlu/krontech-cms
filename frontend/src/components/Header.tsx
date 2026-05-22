'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';
import { Menu, X, Globe, ArrowRight } from 'lucide-react';
import type { Locale } from '../i18n';
import { t } from '../lib/dictionaries';
import { Button } from './ui/Button';
import { KronLogo } from './KronLogo';

interface HeaderProps {
  locale: Locale;
}

export function Header({ locale }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const tr = t(locale);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const otherLocale: Locale = locale === 'en' ? 'tr' : 'en';

  const switchLocaleHref = (() => {
    if (!pathname) return `/${otherLocale}`;
    if (pathname === `/${locale}`) return `/${otherLocale}`;
    if (pathname.startsWith(`/${locale}/`)) {
      return pathname.replace(`/${locale}/`, `/${otherLocale}/`);
    }
    return `/${otherLocale}`;
  })();

  const navLinks = [
    { href: `/${locale}/products`, label: tr.nav.products },
    { href: `/${locale}/resources`, label: tr.nav.resources },
    { href: `/${locale}/blog`, label: tr.nav.blog },
    { href: `/${locale}/about`, label: tr.nav.about },
  ];

  const isActive = (href: string) =>
      pathname === href || (href !== `/${locale}` && pathname?.startsWith(href));

  return (
      <header
          className={clsx(
              'sticky top-0 z-50 transition-all duration-300',
              scrolled
                  ? 'border-b border-[var(--border-soft)] bg-white/85 backdrop-blur-xl supports-[backdrop-filter]:bg-white/70'
                  : 'bg-transparent',
          )}
      >
        {/* Hairline accent at the very top */}
        <div
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-400/40 to-transparent opacity-70"
            aria-hidden
        />

        <div className="container-wide flex h-16 items-center justify-between md:h-20">
          <Link
              href={`/${locale}`}
              aria-label="Kron home"
              className="group flex-shrink-0 transition-opacity hover:opacity-90"
          >
            <KronLogo size="md" />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center md:flex">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                  <Link
                      key={link.href}
                      href={link.href}
                      className={clsx(
                          'group relative px-4 py-2 text-[15px] font-medium transition-colors',
                          active ? 'text-[var(--text-strong)]' : 'text-[var(--text-body)] hover:text-[var(--text-strong)]',
                      )}
                  >
                    {link.label}
                    {/* Underline accent */}
                    <span
                        className={clsx(
                            'pointer-events-none absolute inset-x-3 -bottom-0.5 h-px origin-center bg-gradient-to-r from-transparent via-brand-400 to-transparent transition-transform duration-300',
                            active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
                        )}
                    />
                  </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <Link
                href={switchLocaleHref}
                className="group inline-flex items-center gap-1.5 rounded-full border border-[var(--border-soft)] bg-[var(--surface-card)] px-3 py-1.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-[var(--text-body)] transition-all hover:border-brand-400/40 hover:bg-brand-400/[0.06] hover:text-[var(--text-strong)]"
                aria-label={`Switch to ${otherLocale}`}
            >
              <Globe className="size-3.5 transition-transform group-hover:rotate-12" />
              {otherLocale}
            </Link>
            <Button href={`/${locale}/contact`} size="sm" icon>
              {tr.nav.requestDemo}
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
              className="-mr-2 inline-flex size-10 items-center justify-center rounded-lg text-[var(--text-strong)] transition-colors hover:bg-[var(--surface-raised)] md:hidden"
              onClick={() => setOpen((o) => !o)}
              aria-label="Toggle menu"
              aria-expanded={open}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>

        {/* Scroll progress bar */}
        <div
            className={clsx(
                'pointer-events-none absolute inset-x-0 bottom-0 h-px transition-opacity',
                scrolled ? 'opacity-100' : 'opacity-0',
            )}
            aria-hidden
        >
          <div
              className="h-full bg-brand-600 transition-[width] duration-150"
              style={{ width: `${progress}%` }}
          />
        </div>

        {/* Mobile menu */}
        <div
            className={clsx(
                'md:hidden',
                'overflow-hidden border-t border-[var(--border-soft)] bg-white/95 backdrop-blur-xl transition-[max-height,opacity] duration-300',
                open ? 'max-h-[80vh] opacity-100' : 'max-h-0 opacity-0',
            )}
        >
          <div className="container-wide flex flex-col gap-1 py-5">
            {navLinks.map((link, i) => (
                <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="group flex items-center justify-between rounded-xl border border-transparent px-4 py-3.5 text-sm font-medium text-[var(--text-body)] transition-all hover:border-[var(--border-soft)] hover:bg-[var(--surface-raised)] hover:text-[var(--text-strong)]"
                    style={{ animationDelay: `${i * 50}ms` }}
                >
                  <span>{link.label}</span>
                  <ArrowRight className="size-4 text-[var(--text-muted)] transition-all group-hover:translate-x-0.5 group-hover:text-brand-300" />
                </Link>
            ))}
            <div className="mt-3 flex items-center gap-3 border-t border-[var(--border-soft)] px-4 pt-4">
              <Link
                  href={switchLocaleHref}
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-soft)] bg-[var(--surface-card)] px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[var(--text-body)]"
              >
                <Globe className="size-3.5" />
                {otherLocale}
              </Link>
              <Button href={`/${locale}/contact`} size="sm" icon>
                {tr.nav.requestDemo}
              </Button>
            </div>
          </div>
        </div>
      </header>
  );
}