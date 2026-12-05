import { z } from 'zod';
import { email } from './auth-fields.schema';

export const loginSchema = z.object({
  email,
  password: z.string().min(1, 'Champ obligatoire.'),
});

export type LoginValues = z.infer<typeof loginSchema>;
