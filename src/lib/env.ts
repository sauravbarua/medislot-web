import { z } from 'zod';

const envSchema = z.object({
  API_INTERNAL_URL: z.url(),
  NEXT_PUBLIC_APP_URL: z.url(),
});

export const env = envSchema.parse({
  API_INTERNAL_URL: process.env.API_INTERNAL_URL,
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
});
