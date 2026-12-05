import type { AssistantAnswer } from './send-message';

export function answerLink({
  kind,
  searchUrl,
}: Pick<AssistantAnswer, 'kind' | 'searchUrl'>) {
  switch (kind) {
    case 'RESULTS':
      return { href: searchUrl, label: 'Voir tous les résultats' };
    case 'NO_RESULTS':
    case 'UNAVAILABLE':
      return { href: searchUrl, label: 'Ouvrir la recherche' };
    case 'REFUSAL_SYMPTOM':
      return { href: '/specialties', label: 'Voir les spécialités' };
    default:
      return null;
  }
}
