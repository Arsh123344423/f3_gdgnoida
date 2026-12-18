import { NextRequest, NextResponse } from 'next/server';
import {
  AUTH_COOKIE_NAME,
  AUTH_SESSION_MAX_AGE_SECONDS,
  createAuthSession,
  isAuthConfigured,
  verifyLoginCredentials
} from '@/lib/auth';

function isCredentials(value: unknown): value is { id: string; password: string } {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    typeof value.id === 'string' &&
    'password' in value &&
    typeof value.password === 'string'
  );
}

export async function POST(request: NextRequest) {
  if (!isAuthConfigured()) {
    return NextResponse.json(
      { error: 'Login is not configured on the server.' },
      { status: 503, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const body: unknown = await request.json().catch(() => null);
  if (!isCredentials(body)) {
    return NextResponse.json(
      { error: 'Enter an ID and password.' },
      { status: 400, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  if (!verifyLoginCredentials(body.id, body.password)) {
    return NextResponse.json(
      { error: 'Incorrect ID or password.' },
      { status: 401, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const response = NextResponse.json(
    { authenticated: true },
    { headers: { 'Cache-Control': 'no-store' } }
  );
  response.cookies.set(AUTH_COOKIE_NAME, createAuthSession(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: AUTH_SESSION_MAX_AGE_SECONDS
  });
  return response;
}
