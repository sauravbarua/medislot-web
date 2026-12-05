'use client';

import { useQuery } from '@tanstack/react-query';
import { FormAlert } from '@/features/auth/components/form-alert';
import { errorMessage } from '@/lib/error-messages-fr';
import { availabilityApi } from '../api/availability-api';
import { DayHours } from './day-hours';

const DAYS = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];

export function WeeklyHours() {
  const { data, isPending, error } = useQuery({
    queryKey: ['doctor', 'rules'],
    queryFn: availabilityApi.rules,
  });

  if (isPending) return <p role="status">Chargement…</p>;
  if (!data) return <FormAlert message={errorMessage(error)} />;

  return (
    <>
      <FormAlert
        tone="info"
        message="Modifier vos horaires n’annule pas les rendez-vous déjà pris."
      />
      <section className="border-line rounded-xl border p-6">
        <h2 className="font-display text-2xl font-bold">Horaires de la semaine</h2>
        <ul>
          {DAYS.map((name, index) => (
            <DayHours
              key={name}
              name={name}
              weekday={index + 1}
              rules={data.filter((rule) => rule.weekday === index + 1)}
            />
          ))}
        </ul>
      </section>
    </>
  );
}
