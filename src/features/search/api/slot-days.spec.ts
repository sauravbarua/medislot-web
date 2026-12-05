import { describe, expect, it } from 'vitest';
import { addDays, groupByDay, todayInParis } from './slot-days';

describe('slot days', () => {
  it('uses the Paris date', () => {
    expect(todayInParis(new Date('2026-12-31T23:30:00Z'))).toBe('2027-01-01');
  });

  it('adds days across months', () => {
    expect(addDays('2026-12-25', 13)).toBe('2027-01-07');
  });

  it('groups slots with Paris times', () => {
    const [day] = groupByDay(['2026-12-07T08:00:00.000Z', '2026-12-07T08:30:00.000Z']);
    expect(day?.times.map((slot) => slot.time)).toEqual(['09:00', '09:30']);
  });
});
