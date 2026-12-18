import { NextRequest } from 'next/server';
import { moderatePlayer } from '@/lib/gameStore';
import { handleRouteError, jsonNoStore } from '@/lib/routeHelper';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const action =
      body.action === 'approve' || body.action === 'rename' || body.action === 'remove'
        ? body.action
        : 'remove';
    return jsonNoStore(moderatePlayer(body.playerId, action, body.name));
  } catch (err) {
    return handleRouteError(err);
  }
}
