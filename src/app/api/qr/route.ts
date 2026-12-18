import { NextRequest } from 'next/server';
import QRCode from 'qrcode';
import { getLanIPv4 } from '@/lib/gameStore';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const port = req.nextUrl.port || '3000';
  const target = req.nextUrl.searchParams.get('url') || `http://${getLanIPv4()}:${port}/play`;
  const svg = await QRCode.toString(target, {
    type: 'svg',
    margin: 1,
    errorCorrectionLevel: 'M',
    color: {
      dark: '#07080A',
      light: '#FFFFFF'
    }
  });

  return new Response(svg, {
    headers: {
      'Content-Type': 'image/svg+xml; charset=utf-8',
      'Cache-Control': 'no-store'
    }
  });
}
