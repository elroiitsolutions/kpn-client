export function getBackendOrigin(): string {
  if (process.env.NEXT_PUBLIC_API_URL) {
    return process.env.NEXT_PUBLIC_API_URL.replace(/\/api\/?$/, '').replace(/\/$/, '');
  }
  if (typeof window !== 'undefined') {
    const isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    if (!isLocal) {
      return 'https://kpn-gcp.elroiitsolutions.com';
    }
  }
  if (process.env.NODE_ENV === 'production') {
    return 'https://kpn-gcp.elroiitsolutions.com';
  }
  return 'http://localhost:5000';
}

export function getBackendMediaUrl(mediaPath: string): string {
  const origin = getBackendOrigin();
  const clean = mediaPath.startsWith('/') ? mediaPath : `/${mediaPath}`;
  return encodeURI(`${origin}${clean}`);
}

const LEGACY_BROCHURE_FILENAME_MAP: Record<string, string> = {
  'AVP Kanagam Avenue Brouchure (1) (1).pdf': 'AVP Kanagam Avenue Brouchure (1).pdf',
};

/**
 * Normalizes brochure URLs from CMS/database or static data so legacy `/brouchure/...`
 * paths, old backend origins, and invalid local filesystem paths resolve cleanly.
 */
export function resolveBrochureUrl(rawUrl?: string | null): string {
  if (!rawUrl || typeof rawUrl !== 'string') return '';
  const trimmed = rawUrl.trim();
  if (!trimmed || /^[a-zA-Z]:[\\/]/.test(trimmed)) return '';

  let normalized = trimmed;

  if (normalized.startsWith('/brouchure/')) {
    const rawFilename = normalized.slice('/brouchure/'.length);
    const decodedFilename = (() => {
      try {
        return decodeURIComponent(rawFilename);
      } catch {
        return rawFilename;
      }
    })();
    const mappedFilename = LEGACY_BROCHURE_FILENAME_MAP[decodedFilename] || decodedFilename;
    normalized = getBackendMediaUrl(`/uploads/media/brochures/${mappedFilename}`);
  } else if (normalized.startsWith('/uploads/')) {
    normalized = getBackendMediaUrl(normalized);
  } else if (normalized.startsWith('https://kpnbackend.elroiitsolutions.com')) {
    normalized = normalized.replace('https://kpnbackend.elroiitsolutions.com', getBackendOrigin());
  }

  try {
    return encodeURI(decodeURI(normalized));
  } catch {
    return encodeURI(normalized);
  }
}
