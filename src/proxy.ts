import { NextRequest, NextResponse } from 'next/server';
import { AUTH_COOKIE_NAME, isValidAuthSession } from '@/lib/auth';

export function proxy(request: NextRequest) {
  const session = request.cookies.get(AUTH_COOKIE_NAME)?.value;
  if (isValidAuthSession(session)) return NextResponse.next();

  return NextResponse.json(
    { error: 'Authentication required.' },
    { status: 401, headers: { 'Cache-Control': 'no-store' } }
  );
}

export const config = {
  matcher: '/api/host/:path*'
};
