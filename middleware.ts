import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { ALL_CALCULATORS } from '@/lib/calculators';
import { buildShortCalculatorRedirectMap } from '@/lib/redirects';

const SHORT_CALCULATOR_REDIRECTS = buildShortCalculatorRedirectMap(ALL_CALCULATORS);

export function middleware(request: NextRequest) {
  const host = request.headers.get('host') || '';
  const pathname = request.nextUrl.pathname;

  // CD-009: 1-hop 301 redirect for missing `-calculator` slugs (e.g. /calculators/finance/mortgage)
  const trimmedPath = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  const shortRedirectTarget = SHORT_CALCULATOR_REDIRECTS.get(trimmedPath);
  if (shortRedirectTarget) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = shortRedirectTarget;
    if (host === 'calcdigi.com' || host.endsWith('.vercel.app')) {
      redirectUrl.host = 'www.calcdigi.com';
      redirectUrl.protocol = 'https:';
    }
    return NextResponse.redirect(redirectUrl, 301);
  }

  // Only perform domain redirect if we are on the production apex or vercel subdomain
  if (host === 'calcdigi.com' || host.endsWith('.vercel.app')) {
    const url = request.nextUrl.clone();
    url.host = 'www.calcdigi.com';
    url.protocol = 'https:';
    return NextResponse.redirect(url, 308);
  }

  // Handle direct .md extension requests or Accept: text/markdown content negotiation
  // Skip API routes, static files, and Next.js internals
  if (
    !pathname.startsWith('/api') &&
    !pathname.startsWith('/_next') &&
    !pathname.startsWith('/static')
  ) {
    const acceptHeader = request.headers.get('accept') || '';
    const wantsMarkdown =
      pathname.endsWith('.md') || acceptHeader.includes('text/markdown');

    if (wantsMarkdown) {
      const targetPath = pathname.endsWith('.md')
        ? pathname.slice(0, -3) || '/'
        : pathname;
      const rewriteUrl = request.nextUrl.clone();
      rewriteUrl.pathname = '/api/markdown';
      rewriteUrl.searchParams.set('path', targetPath);
      return NextResponse.rewrite(rewriteUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};
