import { z } from 'zod';

const synonymList = (value: string) =>
  value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

export const specialtySchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Indiquez un nom.')
    .max(80)
    .regex(/[a-zA-Z0-9À-ÿ]/, 'Le nom doit contenir une lettre.'),
  description: z.string().trim().min(1, 'Indiquez une description.').max(500),
  synonyms: z.string().refine((value) => {
    const items = synonymList(value);
    return items.length <= 30 && items.every((item) => item.length <= 60);
  }, '30 synonymes maximum, de 60 caractères chacun.'),
});

export type SpecialtyValues = z.infer<typeof specialtySchema>;
export { synonymList };
