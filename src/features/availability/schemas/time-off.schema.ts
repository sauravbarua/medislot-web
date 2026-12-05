import { z } from 'zod';

export const timeOffSchema = z
  .object({
    date: z.iso.date('Choisissez une date.'),
    wholeDay: z.boolean(),
    startTime: z.string(),
    endTime: z.string(),
    reason: z.string().trim().min(1, 'Indiquez un motif.').max(200),
  })
  .refine(
    (value) =>
      value.wholeDay ||
      (value.startTime !== '' && value.endTime !== '' && value.startTime < value.endTime),
    { path: ['endTime'], message: 'La fin doit être après le début.' },
  );

export type TimeOffValues = z.infer<typeof timeOffSchema>;
