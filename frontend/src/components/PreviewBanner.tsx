import Link from 'next/link';
import { Eye } from 'lucide-react';
import type { Locale } from '../i18n';

/**
 * Visible indicator that the current render is an unpublished draft
 * (assignment: "Preview link"). Rendered only when ?preview=true is present.
 */
export function PreviewBanner({
  locale,
  slug,
}: {
  locale: Locale;
  slug: string;
}) {
  return (
    <div className="sticky top-0 z-50 flex items-center justify-center gap-3 bg-amber-500 px-4 py-2 text-center text-sm font-medium text-amber-950">
      <Eye className="size-4 flex-shrink-0" />
      <span>
        {locale === 'en'
          ? 'Preview mode — you are viewing an unpublished draft.'
          : 'Önizleme modu — yayınlanmamış bir taslağı görüntülüyorsunuz.'}
      </span>
      <Link
        href={`/${locale}/pages/${slug}`}
        className="rounded-full bg-amber-950/15 px-3 py-0.5 text-xs font-semibold underline-offset-2 hover:underline"
      >
        {locale === 'en' ? 'Exit preview' : 'Önizlemeden çık'}
      </Link>
    </div>
  );
}
