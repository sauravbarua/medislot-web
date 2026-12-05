let inFlight: Promise<boolean> | null = null;

async function requestRefresh(): Promise<boolean> {
  const response = await fetch('/api/v1/auth/refresh', { method: 'POST' });
  if (response.ok) return true;

  const body = (await response.json().catch(() => null)) as { code?: string } | null;
  if (body?.code !== 'TOKEN_ROTATED') return false;

  // Another tab has just refreshed: give the browser time to store its cookies.
  await new Promise((resolve) => setTimeout(resolve, 500));
  return true;
}

export function refreshSession(): Promise<boolean> {
  inFlight ??= requestRefresh()
    .catch(() => false)
    .finally(() => {
      inFlight = null;
    });
  return inFlight;
}
