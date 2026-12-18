import { NextRequest } from 'next/server';
import { buildPublicState } from '@/lib/gameStore';
import { jsonNoStore } from '@/lib/routeHelper';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const playerId = req.nextUrl.searchParams.get('playerId');
  const role = req.nextUrl.searchParams.get('role') || 'public';
  return jsonNoStore(buildPublicState(playerId, role));
}
