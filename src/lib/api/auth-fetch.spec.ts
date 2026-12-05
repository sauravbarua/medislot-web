import { describe, expect, it, vi } from 'vitest';
import { createAuthFetch } from './auth-fetch';

const url = 'http://localhost:3000/api/v1/me';
const expired = () => Response.json({ code: 'TOKEN_EXPIRED' }, { status: 401 });

describe('createAuthFetch', () => {
  it('refreshes and retries once', async () => {
    const base = vi
      .fn()
      .mockResolvedValueOnce(expired())
      .mockResolvedValueOnce(new Response('ok'));
    const refresh = vi.fn().mockResolvedValue(true);

    const response = await createAuthFetch(refresh, base)(new Request(url));

    expect(response.status).toBe(200);
    expect(refresh).toHaveBeenCalledTimes(1);
    expect(base).toHaveBeenCalledTimes(2);
  });

  it('does not refresh on auth routes', async () => {
    const base = vi.fn().mockResolvedValue(expired());
    const refresh = vi.fn();

    await createAuthFetch(
      refresh,
      base,
    )(new Request('http://localhost:3000/api/v1/auth/login'));

    expect(refresh).not.toHaveBeenCalled();
  });
});
