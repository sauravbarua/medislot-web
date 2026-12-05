import { z } from 'zod';

interface Range {
  startTime: string;
  endTime: string;
}

const time = z
  .string()
  .regex(/^([01]\d|2[0-3]):(00|30)$/, 'Choisissez une heure pile ou la demie.')
  .refine((value) => value >= '06:00' && value <= '22:00', 'Entre 06:00 et 22:00.');

export const ruleSchema = (others: Range[]) =>
  z
    .object({ startTime: time, endTime: time })
    .refine((rule) => rule.startTime < rule.endTime, {
      message: 'La fin doit être après le début.',
    })
    .refine(
      (rule) =>
        !others.some(
          (other) => rule.startTime < other.endTime && rule.endTime > other.startTime,
        ),
      { message: 'Cette plage en chevauche une autre.' },
    );
