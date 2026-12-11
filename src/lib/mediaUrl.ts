export function getBackendOrigin(): string {
  if (process.env.NEXT_PUBLIC_API_URL) {
    return process.env.NEXT_PUBLIC_API_URL.replace(/\/api\/?$/, '').replace(/\/$/, '');
  }
  if (typeof window !== 'undefined') {
    const isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    if (!isLocal) {
      return 'https://kpnbackend.elroiitsolutions.com';
    }
  }
  if (process.env.NODE_ENV === 'production') {
    return 'https://kpnbackend.elroiitsolutions.com';
  }
  return 'http://localhost:5000';
}

export function getBackendMediaUrl(mediaPath: string): string {
  const origin = getBackendOrigin();
  const clean = mediaPath.startsWith('/') ? mediaPath : `/${mediaPath}`;
  return `${origin}${clean}`;
}
