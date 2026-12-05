import { connection } from 'next/server';

export async function isAssistantEnabled(): Promise<boolean> {
  // Read the variable at run time, not at build time.
  await connection();
  return process.env.ASSISTANT_ENABLED === 'true';
}
