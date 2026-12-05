import { describe, expect, it } from 'vitest';
import { canCancel, splitAppointments } from './appointment-state';

const now = Date.parse('2026-12-10T08:00:00Z');
const make = (startsAt: string, status = 'CONFIRMED') => ({
  status,
  startsAt,
  endsAt: new Date(Date.parse(startsAt) + 30 * 60_000).toISOString(),
  cancellableUntil: new Date(Date.parse(startsAt) - 2 * 3_600_000).toISOString(),
});

describe('appointment state', () => {
  it('allows cancelling before the cutoff only', () => {
    expect(canCancel(make('2026-12-10T11:00:00Z'), now)).toBe(true);
    expect(canCancel(make('2026-12-10T09:00:00Z'), now)).toBe(false);
  });

  it('puts the soonest upcoming appointment first', () => {
    const late = make('2026-12-20T09:00:00Z');
    const soon = make('2026-12-11T09:00:00Z');
    expect(splitAppointments([late, soon], now).upcoming).toEqual([soon, late]);
  });

  it('treats cancelled appointments as past', () => {
    const cancelled = make('2026-12-11T09:00:00Z', 'CANCELLED');
    expect(splitAppointments([cancelled], now).past).toEqual([cancelled]);
  });
});
