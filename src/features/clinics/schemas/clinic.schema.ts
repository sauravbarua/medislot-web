import { z } from 'zod';

export const clinicSchema = z.object({
  name: z.string().trim().min(1, 'Indiquez un nom.').max(120),
  address: z.string().trim().min(1, 'Indiquez une adresse.').max(200),
  postalCode: z.string().regex(/^\d{5}$/, 'Le code postal compte 5 chiffres.'),
  city: z.string().trim().min(1, 'Indiquez une ville.').max(80),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d .-]{6,20}$/, 'Numéro de téléphone invalide.'),
  isActive: z.boolean(),
});

export type ClinicValues = z.infer<typeof clinicSchema>;
