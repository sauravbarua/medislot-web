import { z } from 'zod';
import { email } from './auth-fields.schema';

export const emailSchema = z.object({ email });

export type EmailValues = z.infer<typeof emailSchema>;
