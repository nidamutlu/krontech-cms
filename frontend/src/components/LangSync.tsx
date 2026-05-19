'use client';

import { useEffect } from 'react';
import type { Locale } from '../i18n';

/**
 * The root layout cannot read the [locale] route segment, so it renders
 * <html lang="en"> by default. This component corrects the document language
 * for the Turkish tree so assistive tech and search engines see the right
 * lang attribute (accessibility + SEO/hreflang correctness requirement).
 */
export function LangSync({ locale }: { locale: Locale }) {
  useEffect(() => {
    if (document.documentElement.lang !== locale) {
      document.documentElement.lang = locale;
    }
  }, [locale]);
  return null;
}
