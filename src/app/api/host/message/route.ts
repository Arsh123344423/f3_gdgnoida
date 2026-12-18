import { NextRequest } from 'next/server';
import { setBroadcastMessage } from '@/lib/gameStore';
import { handleRouteError, jsonNoStore } from '@/lib/routeHelper';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    return jsonNoStore(setBroadcastMessage(body.text));
  } catch (err) {
    return handleRouteError(err);
  }
}
