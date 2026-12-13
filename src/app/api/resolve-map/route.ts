import { NextResponse } from 'next/server';
import { resolveMapEmbedUrl } from '@/lib/mapUtils';

const ALLOWED_SHORT_MAP_HOSTS = new Set(['maps.app.goo.gl', 'goo.gl']);

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const rawUrl = searchParams.get('url')?.trim();

  if (!rawUrl) {
    return NextResponse.json({ error: 'Missing url parameter' }, { status: 400 });
  }

  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return NextResponse.json({ error: 'Invalid URL' }, { status: 400 });
  }

  if (parsed.protocol !== 'https:' || !ALLOWED_SHORT_MAP_HOSTS.has(parsed.hostname)) {
    return NextResponse.json({ embedUrl: resolveMapEmbedUrl(rawUrl) });
  }

  try {
    const response = await fetch(parsed.toString(), {
      method: 'GET',
      redirect: 'follow',
      signal: AbortSignal.timeout(5000),
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; KPNPromoters/1.0)',
      },
    });

    const resolvedUrl = response.url || rawUrl;
    const embedUrl = resolveMapEmbedUrl(resolvedUrl);

    return NextResponse.json({
      resolvedUrl,
      embedUrl,
    });
  } catch {
    return NextResponse.json({ error: 'Failed to resolve short map link' }, { status: 502 });
  }
}
