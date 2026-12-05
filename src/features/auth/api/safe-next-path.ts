const BASE = 'http://local.invalid';

// Only same-site paths, to avoid open redirects.
export function safeNextPath(next: string | null): string | null {
  if (!next?.startsWith('/')) return null;
  const url = new URL(next, BASE);
  if (url.origin !== BASE || url.pathname.startsWith('//')) return null;
  return `${url.pathname}${url.search}`;
}
