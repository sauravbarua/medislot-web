import { describe, expect, it } from 'vitest';
import { matchSpecialty } from './match-specialty';

const list = [{ name: 'Pédiatre', slug: 'pediatre', synonyms: ['enfant'] }];

describe('matchSpecialty', () => {
  it('ignores accents and case', () => {
    expect(matchSpecialty(list, 'PEDIATRE')?.slug).toBe('pediatre');
  });

  it('matches a synonym', () => {
    expect(matchSpecialty(list, 'Enfant')?.slug).toBe('pediatre');
  });

  it('returns nothing for unknown text', () => {
    expect(matchSpecialty(list, 'xyz')).toBeUndefined();
  });
});
