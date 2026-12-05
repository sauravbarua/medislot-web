import createClient from 'openapi-fetch';
import { createAuthFetch } from './auth-fetch';
import { refreshSession } from './refresh-session';
import type { paths } from './schema';

export const browserApi = createClient<paths>({
  baseUrl: '',
  fetch: createAuthFetch(refreshSession),
});
