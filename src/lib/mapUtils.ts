const DEFAULT_FALLBACK_MAP_EMBED =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3889.7854619438317!2d80.06316277578278!3d12.857147717326888!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52f77864f14c27%3A0x882a1708f519543e!2sUrapakkam%2C%20Chennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin';

/**
 * Extracts a clean URL if a full `<iframe ... src="...">` snippet was pasted.
 */
export function extractMapInputUrl(rawInput: string): string {
  const trimmed = rawInput.trim();
  const iframeSrcMatch = trimmed.match(/src=["']([^"']+)["']/i);
  return iframeSrcMatch ? iframeSrcMatch[1].trim() : trimmed;
}

/**
 * Converts Google Maps share/place URLs (e.g. `/maps/place/.../@lat,lng`) into
 * embeddable `output=embed` URLs so they render inside `<iframe>` without X-Frame-Options errors.
 */
export function resolveMapEmbedUrl(rawUrl?: string | null, fallbackQuery?: string): string {
  if (!rawUrl || typeof rawUrl !== 'string') {
    return fallbackQuery
      ? `https://maps.google.com/maps?q=${encodeURIComponent(fallbackQuery)}&z=15&output=embed`
      : DEFAULT_FALLBACK_MAP_EMBED;
  }

  const cleaned = extractMapInputUrl(rawUrl);
  if (!cleaned) {
    return fallbackQuery
      ? `https://maps.google.com/maps?q=${encodeURIComponent(fallbackQuery)}&z=15&output=embed`
      : DEFAULT_FALLBACK_MAP_EMBED;
  }

  if ((cleaned.includes('/maps/embed') || cleaned.includes('output=embed')) && !cleaned.includes('!6m8')) {
    return cleaned;
  }

  const placeMatch = cleaned.match(/\/maps\/place\/([^/@?#]+)/i);
  const placeName = placeMatch
    ? (() => {
        try {
          return decodeURIComponent(placeMatch[1].replace(/\+/g, ' '));
        } catch {
          return placeMatch[1].replace(/\+/g, ' ');
        }
      })()
    : '';

  // Prefer exact place/pin coordinates (!3d<lat>!4d<lng>) over viewport center (/@<lat>,<lng>)
  const exactPinMatch = cleaned.match(/!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/);
  if (exactPinMatch) {
    const [, lat, lng] = exactPinMatch;
    const labelSuffix = placeName ? `+(${encodeURIComponent(placeName)})` : '';
    return `https://maps.google.com/maps?q=${lat},${lng}${labelSuffix}&z=16&output=embed`;
  }

  // Fallback to viewport coordinates in Google Maps URLs like /@13.008,80.163,15z
  const coordsMatch = cleaned.match(/@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/);
  if (coordsMatch) {
    const [, lat, lng] = coordsMatch;
    const labelSuffix = placeName ? `+(${encodeURIComponent(placeName)})` : '';
    return `https://maps.google.com/maps?q=${lat},${lng}${labelSuffix}&z=16&output=embed`;
  }

  // Match place name in /maps/place/Place+Name/...
  if (placeName) {
    return `https://maps.google.com/maps?q=${encodeURIComponent(placeName)}&z=15&output=embed`;
  }

  // Short links (maps.app.goo.gl) or non-embeddable URLs cannot be framed directly
  if (fallbackQuery) {
    return `https://maps.google.com/maps?q=${encodeURIComponent(fallbackQuery)}&z=15&output=embed`;
  }

  return DEFAULT_FALLBACK_MAP_EMBED;
}

/**
 * Extracts latitude and longitude from a Google Maps URL (`!3d,!4d`, `?q=lat,lng`, or `@lat,lng`).
 */
export function extractCoordsFromMapUrl(rawUrl?: string | null): { lat: number; lng: number } | null {
  if (!rawUrl || typeof rawUrl !== 'string') return null;
  const cleaned = extractMapInputUrl(rawUrl);
  if (!cleaned) return null;

  const exactPinMatch = cleaned.match(/!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/);
  if (exactPinMatch) {
    return { lat: parseFloat(exactPinMatch[1]), lng: parseFloat(exactPinMatch[2]) };
  }

  const queryCoordsMatch = cleaned.match(/[?&]q=(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/);
  if (queryCoordsMatch) {
    return { lat: parseFloat(queryCoordsMatch[1]), lng: parseFloat(queryCoordsMatch[2]) };
  }

  const atCoordsMatch = cleaned.match(/@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/);
  if (atCoordsMatch) {
    return { lat: parseFloat(atCoordsMatch[1]), lng: parseFloat(atCoordsMatch[2]) };
  }

  return null;
}

/**
 * Resolves a "Get Direction" URL using exact pinned coordinates when available.
 */
export function resolveDirectionsUrl(rawUrl?: string | null, fallbackQuery?: string): string {
  const coords = extractCoordsFromMapUrl(rawUrl);
  if (coords) {
    return `https://www.google.com/maps/dir/?api=1&destination=${coords.lat},${coords.lng}`;
  }
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fallbackQuery || '')}`;
}
