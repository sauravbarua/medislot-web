import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  // Component tests opt into jsdom with a comment at the top of the file.
  test: { environment: 'node', include: ['src/**/*.spec.{ts,tsx}'] },
});
