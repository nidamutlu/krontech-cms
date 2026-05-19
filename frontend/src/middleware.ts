import { NextRequest, NextResponse } from 'next/server';
import { locales, defaultLocale } from './i18n';

const INTERNAL_API =
  process.env.INTERNAL_API_URL ??
  process.env.NEXT_PUBLIC_API_URL ??
  'http://localhost:4000';

interface RedirectEntry {
  to: string;
  code: number;
}

// Cache the redirect map in module scope for the lifetime of the lambda
// instance with a short TTL, so we don't hit the API on every request.
let cachedMap: Record<string, RedirectEntry> | null = null;
let cachedAt = 0;
const TTL_MS = 60_000;

async function getRedirectMap(): Promise<Record<string, RedirectEntry>> {
  const now = Date.now();
  if (cachedMap && now - cachedAt < TTL_MS) return cachedMap;
  try {
    const res = await fetch(`${INTERNAL_API}/api/redirects/map`, {
      next: { revalidate: 60 },
    });
    if (res.ok) {
      cachedMap = (await res.json()) as Record<string, RedirectEntry>;
      cachedAt = now;
    }
  } catch {
    // On failure, fall back to whatever we have (or empty) — never block.
  }
  return cachedMap ?? {};
}

export async function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // Skip static, API, admin.
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/admin') ||
    pathname.startsWith('/images') ||
    pathname === '/robots.txt' ||
    pathname === '/sitemap.xml' ||
    pathname === '/favicon.ico'
  ) {
    return NextResponse.next();
  }

  // 1. CMS-managed redirects (legacy URL migration / SEO preservation).
  const map = await getRedirectMap();
  const hit = map[pathname];
  if (hit) {
    const target = hit.to.startsWith('http')
      ? hit.to
      : `${request.nextUrl.origin}${hit.to}`;
    return NextResponse.redirect(target, hit.code === 302 ? 302 : 301);
  }

  // 2. Locale enforcement.
  const hasLocale = locales.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`),
  );
  if (hasLocale) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname === '/' ? '' : pathname}`;
  url.search = search;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ['/((?!_next|api|admin|images|.*\\..*).*)'],
};
