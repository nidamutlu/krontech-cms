'use client';

import { useEffect } from 'react';
import type { Locale } from '../i18n';

export function LangSync({ locale }: { locale: Locale }) {
  useEffect(() => {
    if (document.documentElement.lang !== locale) {
      document.documentElement.lang = locale;
    }
  }, [locale]);
  return null;
}
