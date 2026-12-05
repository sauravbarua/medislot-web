'use client';

import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { DailyChart } from '@/components/shared/daily-chart';
import { doctorAppointmentsApi } from '@/features/appointments/api/doctor-appointments-api';
import { DoctorAppointmentRow } from '@/features/appointments/components/doctor-appointment-row';
import { FormAlert } from '@/features/auth/components/form-alert';
import { errorMessage } from '@/lib/error-messages-fr';
import { dashboardApi } from '../api/dashboard-api';

export function DoctorDashboard() {
  const stats = useQuery({
    queryKey: ['doctor', 'dashboard'],
    queryFn: dashboardApi.doctor,
  });
  const today = useQuery({
    queryKey: ['doctor', 'appointments', 'today'],
    queryFn: doctorAppointmentsApi.today,
  });

  if (stats.isPending) return <p role="status">Chargement…</p>;
  if (!stats.data) return <FormAlert message={errorMessage(stats.error)} />;

  const { kpis, appointmentsPerDay } = stats.data;
  const cards = [
    ['Aujourd’hui', kpis.today],
    ['À venir', kpis.upcoming],
    ['Terminés (30 jours)', kpis.completedLast30Days],
    ['Annulés (30 jours)', kpis.cancelledLast30Days],
  ] as const;

  return (
    <>
      <dl className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(([title, value]) => (
          <div key={title} className="border-line rounded-xl border p-5">
            <dt className="text-ink-muted text-sm font-semibold">{title}</dt>
            <dd className="font-display mt-1 text-4xl font-bold">{value}</dd>
          </div>
        ))}
      </dl>
      <section className="border-line rounded-xl border p-6">
        <h2 className="font-display text-2xl font-bold">Rendez-vous par jour</h2>
        <p className="text-ink-muted text-sm">14 derniers et 14 prochains jours.</p>
        <DailyChart data={appointmentsPerDay} />
      </section>
      <section className="border-line rounded-xl border p-6">
        <h2 className="font-display text-2xl font-bold">Aujourd’hui</h2>
        {today.isError && <FormAlert message={errorMessage(today.error)} />}
        {today.data?.length === 0 && (
          <p className="mt-3">Aucun rendez-vous aujourd’hui.</p>
        )}
        <ul>
          {today.data?.map((item) => (
            <DoctorAppointmentRow
              key={item.id}
              appointment={item}
              upcoming={item.status === 'CONFIRMED'}
            />
          ))}
        </ul>
        <Link
          href="/doctor/appointments"
          className="text-brand mt-3 inline-block underline"
        >
          Voir tous mes rendez-vous
        </Link>
      </section>
    </>
  );
}
