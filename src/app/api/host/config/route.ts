import { NextRequest } from 'next/server';
import { updateHostConfig } from '@/lib/gameStore';
import { handleRouteError, jsonNoStore } from '@/lib/routeHelper';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    return jsonNoStore(updateHostConfig(body));
  } catch (err) {
    return handleRouteError(err);
  }
}
