import { z } from 'zod';

export const MAX_MESSAGE_CHARS = 200;

export const messageSchema = z.object({
  message: z.string().trim().min(1).max(MAX_MESSAGE_CHARS),
});

export type MessageValues = z.infer<typeof messageSchema>;
