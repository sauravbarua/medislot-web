import { describe, expect, it } from 'vitest';
import { toSlug } from './specialty-slug';

describe('toSlug', () => {
  it('removes accents and spaces', () => {
    expect(toSlug('Médecine générale')).toBe('medecine-generale');
  });

  it('handles ligatures and symbols', () => {
    expect(toSlug(' ORL & cœur ')).toBe('orl-coeur');
  });
});
