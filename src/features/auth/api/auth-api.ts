import { ApiError } from '@/lib/api/api-error';
import { browserApi } from '@/lib/api/browser-client';
import type { paths } from '@/lib/api/schema';

export type Profile =
  paths['/api/v1/me']['get']['responses'][200]['content']['application/json'];
export type Role = Profile['role'];

async function unwrap<T>(
  request: Promise<{ data?: T; error?: unknown; response: Response }>,
): Promise<T> {
  const { data, error, response } = await request;
  if (!response.ok) throw ApiError.from(response.status, error);
  return data as T;
}

export const authApi = {
  login: (body: { email: string; password: string }) =>
    unwrap(browserApi.POST('/api/v1/auth/login', { body })),
  signUp: (body: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
  }) =>
    unwrap(
      browserApi.POST('/api/v1/auth/sign-up', {
        body: { ...body, confirmsAdult: true },
      }),
    ),
  verifyEmail: (body: { email: string; code: string }) =>
    unwrap(browserApi.POST('/api/v1/auth/verify-email', { body })),
  resendVerification: (email: string) =>
    unwrap(browserApi.POST('/api/v1/auth/resend-verification', { body: { email } })),
  forgotPassword: (email: string) =>
    unwrap(browserApi.POST('/api/v1/auth/forgot-password', { body: { email } })),
  resetPassword: (body: { email: string; code: string; password: string }) =>
    unwrap(browserApi.POST('/api/v1/auth/reset-password', { body })),
  googleStart: (confirmsAdult: boolean) =>
    unwrap(browserApi.POST('/api/v1/auth/google/start', { body: { confirmsAdult } })),
  googleCallback: (body: { code: string; state: string }) =>
    unwrap(browserApi.POST('/api/v1/auth/google/callback', { body })),
  logout: () => unwrap(browserApi.POST('/api/v1/auth/logout')),
  me: () => unwrap(browserApi.GET('/api/v1/me')),
};
