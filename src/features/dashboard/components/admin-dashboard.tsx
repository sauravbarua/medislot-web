'use client';

import { useQuery } from '@tanstack/react-query';
import { DailyChart } from '@/components/shared/daily-chart';
import { FormAlert } from '@/features/auth/components/form-alert';
import { errorMessage } from '@/lib/error-messages-fr';
import { dashboardApi } from '../api/dashboard-api';

const number = new Intl.NumberFormat('fr-FR');

export function AdminDashboard() {
  const { data, isPending, error } = useQuery({
    queryKey: ['admin', 'stats'],
    queryFn: dashboardApi.admin,
  });

  if (isPending) return <p role="status">Chargement…</p>;
  if (!data) return <FormAlert message={errorMessage(error)} />;

  const { usersByRole, appointmentsByStatus, topSpecialties, perClinic } = data;
  const groups = [
    {
      title: 'Utilisateurs par rôle',
      cards: [
        ['Patients', usersByRole.PATIENT],
        ['Médecins', usersByRole.DOCTOR],
        ['Administrateurs', usersByRole.ADMIN],
      ] as const,
    },
    {
      title: 'Rendez-vous par statut',
      cards: [
        ['Confirmés', appointmentsByStatus.CONFIRMED],
        ['Terminés', appointmentsByStatus.COMPLETED],
        ['Annulés', appointmentsByStatus.CANCELLED],
      ] as const,
    },
  ];
  const highest = Math.max(1, ...topSpecialties.map((item) => item.appointments));

  return (
    <>
      {groups.map((group) => (
        <section key={group.title}>
          <h2 className="font-display mb-3 text-xl font-bold">{group.title}</h2>
          <dl className="grid gap-4 sm:grid-cols-3">
            {group.cards.map(([label, value]) => (
              <div key={label} className="border-line rounded-xl border p-5">
                <dt className="text-ink-muted text-sm font-semibold">{label}</dt>
                <dd className="font-display mt-1 text-4xl font-bold">
                  {number.format(value)}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
      <section className="border-line rounded-xl border p-6">
        <h2 className="font-display text-2xl font-bold">Rendez-vous par jour</h2>
        <p className="text-ink-muted text-sm">30 derniers jours, hors annulations.</p>
        <DailyChart data={data.appointmentsPerDay} />
      </section>
      <div className="grid items-start gap-8 xl:grid-cols-2">
        <section className="border-line rounded-xl border p-6">
          <h2 className="font-display text-2xl font-bold">
            Spécialités les plus demandées
          </h2>
          {topSpecialties.length === 0 && <p className="mt-3">Aucune donnée.</p>}
          <ul className="mt-4 flex flex-col gap-4">
            {topSpecialties.map((item) => (
              <li key={item.id}>
                <div className="flex justify-between gap-4">
                  <span className="font-semibold">{item.name}</span>
                  <span className="text-ink-muted">
                    {number.format(item.appointments)}
                  </span>
                </div>
                <div className="bg-tint mt-1 h-2.5 rounded-full">
                  <div
                    className="bg-brand h-full rounded-full"
                    style={{ width: `${(item.appointments / highest) * 100}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </section>
        <section className="border-line rounded-xl border p-6">
          <h2 className="font-display text-2xl font-bold">Chiffres par clinique</h2>
          <ul>
            {perClinic.map((item) => (
              <li
                key={item.id}
                className="border-line flex justify-between gap-4 border-b py-4 last:border-b-0"
              >
                <span>
                  <strong>{item.name}</strong>
                  <br />
                  <span className="text-ink-muted text-sm">{item.city}</span>
                </span>
                <span>{number.format(item.appointments)} rendez-vous</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
