import { z } from 'zod';

export const email = z
  .string()
  .trim()
  .toLowerCase()
  .pipe(z.email('Adresse e-mail invalide.'));

export const newPassword = z
  .string()
  .min(8, '8 caractères minimum.')
  .refine(
    (value) => new TextEncoder().encode(value).length <= 72,
    'Mot de passe trop long.',
  );

export const code = z
  .string()
  .trim()
  .regex(/^\d{6}$/, 'Le code contient 6 chiffres.');

export const name = z.string().trim().min(1, 'Champ obligatoire.').max(80, 'Trop long.');
