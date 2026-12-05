import { NextRequest, NextResponse } from 'next/server';

export function middleware(req: NextRequest) {
  const host = (req.headers.get('host') || '').toLowerCase();
  if (host.startsWith('painel.nextlevelcommerce.com.br') && req.nextUrl.pathname === '/') {
    return NextResponse.rewrite(new URL('/static/painel-agencia.html', req.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/'],
};
