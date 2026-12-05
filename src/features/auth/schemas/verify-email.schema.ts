import { z } from 'zod';
import { code, email } from './auth-fields.schema';

export const verifyEmailSchema = z.object({ email, code });

export type VerifyEmailValues = z.infer<typeof verifyEmailSchema>;
