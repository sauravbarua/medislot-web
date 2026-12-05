import { describe, expect, it } from 'vitest';
import { answerLink } from './answer-link';

describe('answerLink', () => {
  it('links results to the search page', () => {
    expect(answerLink({ kind: 'RESULTS', searchUrl: '/search?city=Lyon' })?.href).toBe(
      '/search?city=Lyon',
    );
  });

  it('sends symptom messages to the specialties', () => {
    expect(answerLink({ kind: 'REFUSAL_SYMPTOM', searchUrl: '/search' })?.href).toBe(
      '/specialties',
    );
  });

  it('adds no link to an emergency answer', () => {
    expect(answerLink({ kind: 'EMERGENCY', searchUrl: '/search' })).toBeNull();
  });
});
