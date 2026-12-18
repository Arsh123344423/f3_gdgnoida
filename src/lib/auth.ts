import { createHmac, timingSafeEqual } from 'node:crypto';

export const AUTH_COOKIE_NAME = 'f3_auth_session';
export const AUTH_SESSION_MAX_AGE_SECONDS = 8 * 60 * 60;

export function isAuthConfigured() {
  return Boolean(
    process.env.F3_LOGIN_ID &&
      process.env.F3_LOGIN_PASSWORD &&
      process.env.F3_SESSION_SECRET
  );
}

function constantTimeEqual(left: string, right: string) {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);
  return leftBuffer.length === rightBuffer.length && timingSafeEqual(leftBuffer, rightBuffer);
}

export function verifyLoginCredentials(id: string, password: string) {
  const expectedId = process.env.F3_LOGIN_ID;
  const expectedPassword = process.env.F3_LOGIN_PASSWORD;
  if (!expectedId || !expectedPassword) return false;
  const validId = constantTimeEqual(id, expectedId);
  const validPassword = constantTimeEqual(password, expectedPassword);
  return validId && validPassword;
}

function signExpiry(expiry: string, secret: string) {
  return createHmac('sha256', secret).update(expiry).digest('hex');
}

export function createAuthSession() {
  const secret = process.env.F3_SESSION_SECRET;
  if (!secret) throw new Error('F3_SESSION_SECRET is not configured');

  const expiry = String(Date.now() + AUTH_SESSION_MAX_AGE_SECONDS * 1000);
  return `${expiry}.${signExpiry(expiry, secret)}`;
}

export function isValidAuthSession(token: string | undefined) {
  const secret = process.env.F3_SESSION_SECRET;
  if (!token || !secret) return false;

  const [expiry, signature, ...extraParts] = token.split('.');
  if (
    !expiry ||
    !signature ||
    extraParts.length > 0 ||
    !/^\d+$/.test(expiry) ||
    !Number.isSafeInteger(Number(expiry)) ||
    Number(expiry) <= Date.now()
  ) {
    return false;
  }

  return constantTimeEqual(signature, signExpiry(expiry, secret));
}
