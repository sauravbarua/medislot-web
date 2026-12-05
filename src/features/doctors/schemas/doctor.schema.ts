import { z } from 'zod';

export const doctorSchema = z.object({
  firstName: z.string().trim().min(1, 'Indiquez un prénom.').max(80),
  lastName: z.string().trim().min(1, 'Indiquez un nom.').max(80),
  email: z.string().trim().pipe(z.email('Adresse e-mail invalide.')),
  specialtyId: z.string().min(1, 'Choisissez une spécialité.'),
  clinicId: z.string().min(1, 'Choisissez une clinique.'),
});

export type DoctorValues = z.infer<typeof doctorSchema>;
