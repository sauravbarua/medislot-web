import { z } from 'zod';
import { email, name, newPassword } from './auth-fields.schema';

export const signUpSchema = z.object({
  firstName: name,
  lastName: name,
  email,
  password: newPassword,
  confirmsAdult: z.boolean().refine((value) => value, 'Vous devez avoir 18 ans ou plus.'),
});

export type SignUpValues = z.infer<typeof signUpSchema>;
