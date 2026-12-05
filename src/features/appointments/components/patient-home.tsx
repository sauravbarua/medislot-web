'use client';

import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { useState } from 'react';
import { PageBand } from '@/components/layout/page-band';
import { Button } from '@/components/ui/button';
import { useCurrentUser } from '@/features/auth/hooks/use-current-user';
import { appointmentsApi } from '../api/appointments-api';
import { splitAppointments } from '../api/appointment-state';
import { AppointmentCard } from './appointment-card';

export function PatientHome() {
  const { data: user } = useCurrentUser();
  const [now] = useState(() => Date.now());
  const { data, isPending, isError, refetch } = useQuery({
    queryKey: ['appointments', 'list'],
    queryFn: appointmentsApi.list,
  });
  const { upcoming, past } = splitAppointments(data?.items ?? [], now);

  return (
    <main>
      <PageBand>
        <p className="text-sm font-semibold">Espace patient</p>
        <h1 className="font-display text-4xl font-bold">Bonjour, {user?.firstName}</h1>
        <Link
          href="/search"
          className="text-brand mt-5 inline-flex min-h-12 items-center rounded-[10px] bg-white px-6 font-semibold"
        >
          Prendre rendez-vous
        </Link>
      </PageBand>

      <div className="mx-auto flex max-w-[1100px] flex-col gap-8 px-6 pt-8">
        {isPending && <p role="status">Chargement de vos rendez-vous…</p>}
        {isError && (
          <div role="alert">
            <p>Impossible d’afficher vos rendez-vous.</p>
            <Button variant="outline" onClick={() => void refetch()}>
              Réessayer
            </Button>
          </div>
        )}
        {data && (
          <>
            <section>
              <h2 className="font-display text-2xl font-bold">Prochains rendez-vous</h2>
              <p className="text-ink-muted text-sm">Horaires à l’heure de Paris.</p>
              {upcoming.length === 0 && (
                <p className="mt-4">Aucun rendez-vous à venir.</p>
              )}
              <ul className="mt-4 flex flex-col gap-4">
                {upcoming.map((item) => (
                  <AppointmentCard key={item.id} appointment={item} now={now} upcoming />
                ))}
              </ul>
            </section>
            <section>
              <h2 className="font-display text-2xl font-bold">Rendez-vous passés</h2>
              {past.length === 0 && <p className="mt-4">Aucun rendez-vous passé.</p>}
              <ul className="mt-4 flex flex-col gap-4">
                {past.map((item) => (
                  <AppointmentCard
                    key={item.id}
                    appointment={item}
                    now={now}
                    upcoming={false}
                  />
                ))}
              </ul>
            </section>
          </>
        )}
      </div>
    </main>
  );
}
