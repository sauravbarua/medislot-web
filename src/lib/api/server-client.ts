import { headers } from 'next/headers';
import createClient from 'openapi-fetch';
import { env } from '@/lib/env';
import type { paths } from './schema';

// Server-side calls come from the web container. Passing the visitor's address
// on lets the API apply its rate limits per visitor, not to the whole site.
export async function getServerApi() {
  const visitorIp = (await headers()).get('x-forwarded-for');
  return createClient<paths>({
    baseUrl: env.API_INTERNAL_URL,
    headers: visitorIp ? { 'x-forwarded-for': visitorIp } : undefined,
  });
}
