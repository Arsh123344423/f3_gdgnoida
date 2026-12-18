import { NextRequest } from 'next/server';
import { getLanIPv4 } from '@/lib/gameStore';
import { jsonNoStore } from '@/lib/routeHelper';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const lanIp = getLanIPv4();
  const port = req.nextUrl.port || '3000';
  return jsonNoStore({
    lanIp,
    port,
    suggestedPlayUrl: `http://${lanIp}:${port}/play`
  });
}
