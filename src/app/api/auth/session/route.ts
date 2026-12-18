import { NextRequest, NextResponse } from 'next/server';
import { AUTH_COOKIE_NAME, isValidAuthSession } from '@/lib/auth';

export function GET(request: NextRequest) {
  const authenticated = isValidAuthSession(request.cookies.get(AUTH_COOKIE_NAME)?.value);
  return NextResponse.json(
    { authenticated },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}
