import { NextResponse } from 'next/server';
import { GameActionError } from './gameStore';
import { SharedGameStateError } from './sharedGameState';

export function jsonNoStore(data: unknown, status = 200) {
  return NextResponse.json(data, {
    status,
    headers: { 'Cache-Control': 'no-store' }
  });
}

export function handleRouteError(err: unknown) {
  if (err instanceof SharedGameStateError) {
    return jsonNoStore({ error: err.message }, err.status);
  }
  if (err instanceof GameActionError) {
    return jsonNoStore({ error: err.message, ...(err.extra || {}) }, err.status);
  }
  console.error('F3 API error:', err);
  return jsonNoStore({ error: 'Internal server error' }, 500);
}
