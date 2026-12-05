'use client';

import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { FormAlert } from '@/features/auth/components/form-alert';
import { errorMessage } from '@/lib/error-messages-fr';
import { isUpcoming } from '../api/appointment-state';
import { doctorAppointmentsApi, PAGE_SIZE } from '../api/doctor-appointments-api';
import { DoctorAppointmentRow } from './doctor-appointment-row';

export function DoctorAppointmentList() {
  const [page, setPage] = useState(1);
  const [now] = useState(() => Date.now());
  const { data, isPending, error } = useQuery({
    queryKey: ['doctor', 'appointments', page],
    queryFn: () => doctorAppointmentsApi.list(page),
  });

  if (isPending) return <p role="status">Chargement…</p>;
  if (!data) return <FormAlert message={errorMessage(error)} />;

  const upcoming = data.items.filter((item) => isUpcoming(item, now)).reverse();
  const cancelled = data.items.filter((item) => item.status === 'CANCELLED');
  const past = data.items.filter(
    (item) => item.status !== 'CANCELLED' && !isUpcoming(item, now),
  );
  const groups = [
    { title: 'À venir', items: upcoming },
    { title: 'Passés', items: past },
    { title: 'Annulés par le patient', items: cancelled },
  ];

  return (
    <>
      {groups.map((group) => (
        <section key={group.title} className="border-line rounded-xl border p-6">
          <h2 className="font-display text-2xl font-bold">{group.title}</h2>
          {group.items.length === 0 && <p className="mt-3">Aucun rendez-vous.</p>}
          <ul>
            {group.items.map((item) => (
              <DoctorAppointmentRow
                key={item.id}
                appointment={item}
                upcoming={isUpcoming(item, now)}
              />
            ))}
          </ul>
        </section>
      ))}
      {data.total > PAGE_SIZE && (
        <div className="flex justify-between">
          <Button
            variant="outline"
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          >
            Plus récents
          </Button>
          <Button
            variant="outline"
            disabled={page * PAGE_SIZE >= data.total}
            onClick={() => setPage(page + 1)}
          >
            Plus anciens
          </Button>
        </div>
      )}
    </>
  );
}
