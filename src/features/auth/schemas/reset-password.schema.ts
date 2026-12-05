import { z } from 'zod';
import { code, email, newPassword } from './auth-fields.schema';

export const resetPasswordSchema = z.object({ email, code, password: newPassword });

export type ResetPasswordValues = z.infer<typeof resetPasswordSchema>;
