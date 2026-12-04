import createClient from 'openapi-fetch';
import { env } from '@/lib/env';
import type { paths } from './schema';

export const serverApi = createClient<paths>({ baseUrl: env.API_INTERNAL_URL });
