import { describe, expect, it } from 'vitest';
import { ruleSchema } from './rule.schema';

const morning = [{ startTime: '09:00', endTime: '12:00' }];
const valid = (startTime: string, endTime: string) =>
  ruleSchema(morning).safeParse({ startTime, endTime }).success;

describe('ruleSchema', () => {
  it('accepts a range that touches another', () => {
    expect(valid('12:00', '14:00')).toBe(true);
  });

  it('rejects an overlap', () => {
    expect(valid('11:30', '13:00')).toBe(false);
  });

  it('rejects times off the half hour or out of hours', () => {
    expect(valid('13:15', '14:00')).toBe(false);
    expect(valid('05:30', '07:00')).toBe(false);
  });
});
