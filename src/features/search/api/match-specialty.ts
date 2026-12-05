interface Matchable {
  name: string;
  slug: string;
  synonyms: string[];
}

const normalize = (value: string) =>
  value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .trim()
    .toLowerCase();

export function matchSpecialty<T extends Matchable>(
  specialties: T[],
  text: string,
): T | undefined {
  const wanted = normalize(text);
  if (!wanted) return undefined;
  return (
    specialties.find((item) => normalize(item.name) === wanted) ??
    specialties.find((item) => item.synonyms.some((word) => normalize(word) === wanted))
  );
}
