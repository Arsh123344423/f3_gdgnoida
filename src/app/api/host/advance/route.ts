import { NextRequest } from 'next/server';
import { advanceHostPhase } from '@/lib/gameStore';
import { handleRouteError, jsonNoStore } from '@/lib/routeHelper';
import { withSharedGameState } from '@/lib/sharedGameState';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const action = typeof body?.action === 'string' ? body.action : 'advance';
    return jsonNoStore(await withSharedGameState(() => advanceHostPhase(action)));
  } catch (err) {
    return handleRouteError(err);
  }
}
