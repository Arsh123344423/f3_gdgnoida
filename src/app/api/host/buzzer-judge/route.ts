import { NextRequest } from 'next/server';
import { judgeBuzzer } from '@/lib/gameStore';
import { handleRouteError, jsonNoStore } from '@/lib/routeHelper';
import { withSharedGameState } from '@/lib/sharedGameState';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    return jsonNoStore(
      await withSharedGameState(() =>
        judgeBuzzer(body.action, {
          points: body.points,
          playerId: body.playerId,
          delta: body.delta,
          ok: body.ok
        })
      )
    );
  } catch (err) {
    return handleRouteError(err);
  }
}
