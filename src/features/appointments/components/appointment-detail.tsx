'use client';

import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { FormAlert } from '@/features/auth/components/form-alert';
import { errorMessage } from '@/lib/error-messages-fr';
import { appointmentsApi } from '../api/appointments-api';
import { canCancel, formatDateTime, STATUS_LABEL } from '../api/appointment-state';
import { useCancelAppointment } from '../hooks/use-cancel-appointment';

const RED = 'h-12 bg-red-700 px-6 text-white hover:bg-red-800';

export function AppointmentDetail({ id, confirmed }: { id: string; confirmed: boolean }) {
  const [now] = useState(() => Date.now());
  const [asking, setAsking] = useState(false);
  const cancel = useCancelAppointment(id);
  const { data, isPending, error } = useQuery({
    queryKey: ['appointments', id],
    queryFn: () => appointmentsApi.get(id),
    retry: false,
  });

  if (isPending) return <p role="status">Chargement…</p>;
  if (!data) return <FormAlert message={errorMessage(error)} />;

  const { doctor, specialty, clinic } = data;

  return (
    <section className="border-line flex flex-col items-start gap-3 rounded-[14px] border p-6">
      {confirmed && data.status === 'CONFIRMED' && (
        <FormAlert
          tone="info"
          message="Votre rendez-vous est confirmé. Un e-mail de confirmation vous est envoyé."
        />
      )}
      <h2 className="font-display text-2xl font-bold">{formatDateTime(data.startsAt)}</h2>
      <p className="font-semibold">
        Dr {doctor.firstName} {doctor.lastName} · {specialty.name}
      </p>
      <address className="not-italic">
        {clinic.name}
        <br />
        {clinic.address}, {clinic.postalCode} {clinic.city}
        <br />
        <a href={`tel:${clinic.phone}`} className="text-brand underline">
          {clinic.phone}
        </a>
      </address>
      {data.patientNote && <p>Votre note : {data.patientNote}</p>}
      <p>Statut : {STATUS_LABEL[data.status]}</p>

      {cancel.error && <FormAlert message={errorMessage(cancel.error)} />}

      {data.status === 'CONFIRMED' &&
        (!canCancel(data, now) ? (
          <>
            <Button disabled className={RED}>
              Annuler le rendez-vous
            </Button>
            <p className="text-ink-muted text-sm">
              Le délai d’annulation en ligne est dépassé. Appelez le cabinet.
            </p>
          </>
        ) : asking ? (
          <div className="flex flex-wrap items-center gap-3">
            <p>Confirmer l’annulation ?</p>
            <Button
              className={RED}
              disabled={cancel.isPending}
              onClick={() => cancel.mutate()}
            >
              Oui, annuler
            </Button>
            <Button variant="outline" className="h-12" onClick={() => setAsking(false)}>
              Non, garder
            </Button>
          </div>
        ) : (
          <Button className={RED} onClick={() => setAsking(true)}>
            Annuler le rendez-vous
          </Button>
        ))}

      <Link href="/patient" className="text-brand underline">
        Retour à mon espace
      </Link>
    </section>
  );
}
