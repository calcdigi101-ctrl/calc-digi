import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const host = request.headers.get('host') || '';
  const pathname = request.nextUrl.pathname;
  const acceptHeader = request.headers.get('accept') || '';

  // Permanently redirect old vercel domain and non-www domain to canonical https://www.calcdigi.com
  if (!host.includes('localhost') && !host.includes('127.0.0.1')) {
    if (host === 'calc-digi.vercel.app' || host === 'calcdigi.com') {
      const url = request.nextUrl.clone();
      url.protocol = 'https';
      url.host = 'www.calcdigi.com';
      url.port = '';
      return NextResponse.redirect(url, 308);
    }
  }

  // AI Answer Engines & Agent Markdown Content Negotiation (.md URLs and Accept: text/markdown)
  const isDirectMd = pathname.endsWith('.md');
  const isMarkdownAccept = acceptHeader.includes('text/markdown');

  if (isDirectMd || (isMarkdownAccept && !pathname.startsWith('/api/') && !pathname.startsWith('/_next/'))) {
    const cleanPath = isDirectMd ? pathname.slice(0, -3) || '/' : pathname;
    const normalizedPath = cleanPath === '/index' ? '/' : cleanPath;
    const rewriteUrl = request.nextUrl.clone();
    rewriteUrl.pathname = '/api/markdown';
    rewriteUrl.searchParams.set('path', normalizedPath);
    return NextResponse.rewrite(rewriteUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};
