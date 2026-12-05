const RETRYABLE = ['TOKEN_EXPIRED', 'UNAUTHENTICATED'];

export function createAuthFetch(
  refresh: () => Promise<boolean>,
  baseFetch: (request: Request) => Promise<Response> = (request) => fetch(request),
) {
  return async (request: Request): Promise<Response> => {
    const retry = request.clone();
    const response = await baseFetch(request);
    const isAuthRoute = new URL(request.url).pathname.startsWith('/api/v1/auth/');
    if (response.status !== 401 || isAuthRoute) return response;

    const body = (await response
      .clone()
      .json()
      .catch(() => null)) as { code?: string } | null;
    if (!body?.code || !RETRYABLE.includes(body.code)) return response;

    return (await refresh()) ? baseFetch(retry) : response;
  };
}
