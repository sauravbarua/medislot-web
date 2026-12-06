// @vitest-environment jsdom
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AppointmentDetail } from './appointment-detail';

const mocks = vi.hoisted(() => ({ get: vi.fn(), cancel: vi.fn() }));

vi.mock('next/navigation', () => ({ useRouter: () => ({ push: vi.fn() }) }));
vi.mock('../api/appointments-api', () => ({
  appointmentsApi: { get: mocks.get, cancel: mocks.cancel },
}));

const hour = 3_600_000;

function renderDetail() {
  mocks.get.mockResolvedValue({
    id: 'a1',
    status: 'CONFIRMED',
    startsAt: new Date(Date.now() + 48 * hour).toISOString(),
    endsAt: new Date(Date.now() + 49 * hour).toISOString(),
    cancellableUntil: new Date(Date.now() + 46 * hour).toISOString(),
    patientNote: null,
    doctor: { id: 'd1', firstName: 'Camille', lastName: 'Martin' },
    specialty: { name: 'Cardiologue' },
    clinic: { name: 'Clinique', address: '1 rue A', postalCode: '69001', city: 'Lyon' },
  });
  render(
    <QueryClientProvider client={new QueryClient()}>
      <AppointmentDetail id="a1" confirmed />
    </QueryClientProvider>,
  );
}

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

describe('AppointmentDetail', () => {
  it('shows the confirmation message', async () => {
    renderDetail();
    expect(await screen.findByText(/Votre rendez-vous est confirmé/)).toBeTruthy();
  });

  it('asks before cancelling', async () => {
    renderDetail();
    fireEvent.click(
      await screen.findByRole('button', { name: 'Annuler le rendez-vous' }),
    );
    expect(screen.getByText('Confirmer l’annulation ?')).toBeTruthy();
    expect(mocks.cancel).not.toHaveBeenCalled();
  });
});
