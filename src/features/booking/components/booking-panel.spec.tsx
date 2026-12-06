// @vitest-environment jsdom
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { BookingPanel } from './booking-panel';

const mocks = vi.hoisted(() => ({ push: vi.fn(), book: vi.fn(), user: vi.fn() }));

vi.mock('next/navigation', () => ({ useRouter: () => ({ push: mocks.push }) }));
vi.mock('@/features/auth/hooks/use-current-user', () => ({
  useCurrentUser: mocks.user,
}));
vi.mock('@/features/appointments/api/appointments-api', () => ({
  appointmentsApi: { book: mocks.book },
}));

const renderPanel = () =>
  render(
    <QueryClientProvider client={new QueryClient()}>
      <BookingPanel doctorId="d1" startsAt="2030-01-07T09:00:00.000Z" />
    </QueryClientProvider>,
  );

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

describe('BookingPanel', () => {
  it('asks a visitor to sign in', () => {
    mocks.user.mockReturnValue({ data: undefined });
    renderPanel();
    const link = screen.getByRole('link', { name: 'Se connecter pour réserver' });
    expect(link.getAttribute('href')).toContain('/login?next=');
  });

  it('does not let a doctor book', () => {
    mocks.user.mockReturnValue({ data: { role: 'DOCTOR' } });
    renderPanel();
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('opens the confirmation screen after booking', async () => {
    mocks.user.mockReturnValue({ data: { role: 'PATIENT' } });
    mocks.book.mockResolvedValue({ id: 'a1' });
    renderPanel();
    fireEvent.click(screen.getByRole('button', { name: 'Confirmer le rendez-vous' }));
    await waitFor(() =>
      expect(mocks.push).toHaveBeenCalledWith('/patient/appointments/a1?confirmed=1'),
    );
  });
});
