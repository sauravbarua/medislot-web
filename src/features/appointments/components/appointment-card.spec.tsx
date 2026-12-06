// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import type { Appointment } from '../api/appointments-api';
import { AppointmentCard } from './appointment-card';

const now = Date.parse('2030-01-01T10:00:00.000Z');

const appointment = (cancellableUntil: string) =>
  ({
    id: 'a1',
    status: 'CONFIRMED',
    startsAt: '2030-01-02T10:00:00.000Z',
    endsAt: '2030-01-02T10:30:00.000Z',
    cancellableUntil,
    doctor: { id: 'd1', firstName: 'Camille', lastName: 'Martin' },
    specialty: { name: 'Cardiologue' },
    clinic: { name: 'Clinique', city: 'Lyon' },
  }) as unknown as Appointment;

const renderCard = (cancellableUntil: string) =>
  render(
    <ul>
      <AppointmentCard appointment={appointment(cancellableUntil)} now={now} upcoming />
    </ul>,
  );

afterEach(cleanup);

describe('AppointmentCard', () => {
  it('offers cancellation before the deadline', () => {
    renderCard('2030-01-02T08:00:00.000Z');
    expect(
      screen.getByRole('link', { name: /Annuler le rendez-vous avec/ }),
    ).toBeTruthy();
  });

  it('disables cancellation after the deadline', () => {
    renderCard('2030-01-01T08:00:00.000Z');
    const button = screen.getByRole('button', { name: 'Annuler' });
    expect((button as HTMLButtonElement).disabled).toBe(true);
  });
});
