import { browserApi } from '@/lib/api/browser-client';
import type { paths } from '@/lib/api/schema';

export type AssistantAnswer =
  paths['/api/v1/assistant/search']['post']['responses'][200]['content']['application/json'];
export type AssistantFilters = AssistantAnswer['filters'];

export async function sendMessage(
  message: string,
  filters: AssistantFilters,
): Promise<AssistantAnswer> {
  const { data, response } = await browserApi.POST('/api/v1/assistant/search', {
    body: { message, filters },
  });
  if (data) return data;
  throw new Error(
    response.status === 429
      ? 'Trop de demandes. Réessayez plus tard ou utilisez la recherche.'
      : 'L’assistant est indisponible. Utilisez la page de recherche.',
  );
}
