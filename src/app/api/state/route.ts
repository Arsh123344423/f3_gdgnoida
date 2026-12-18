import { NextRequest } from 'next/server';
import { buildPublicState } from '@/lib/gameStore';
import { handleRouteError, jsonNoStore } from '@/lib/routeHelper';
import { readSharedGameState } from '@/lib/sharedGameState';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const playerId = req.nextUrl.searchParams.get('playerId');
    const role = req.nextUrl.searchParams.get('role') || 'public';
    const state = await readSharedGameState(() => buildPublicState(playerId, role, false));
    return jsonNoStore(state);
  } catch (err) {
    return handleRouteError(err);
  }
}
