import { NextRequest } from 'next/server';
import { submitPlayerAnswer } from '@/lib/gameStore';
import { handleRouteError, jsonNoStore } from '@/lib/routeHelper';
import { withSharedGameState } from '@/lib/sharedGameState';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    return jsonNoStore(
      await withSharedGameState(() => submitPlayerAnswer(body.playerId, body))
    );
  } catch (err) {
    return handleRouteError(err);
  }
}
