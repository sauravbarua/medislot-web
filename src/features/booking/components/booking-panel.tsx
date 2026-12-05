'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { appointmentsApi } from '@/features/appointments/api/appointments-api';
import { formatDateTime } from '@/features/appointments/api/appointment-state';
import { FormAlert } from '@/features/auth/components/form-alert';
import { useCurrentUser } from '@/features/auth/hooks/use-current-user';
import { errorMessage } from '@/lib/error-messages-fr';

export function BookingPanel({
  doctorId,
  startsAt,
}: {
  doctorId: string;
  startsAt: string;
}) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [note, setNote] = useState('');
  const { data: user } = useCurrentUser();
  const book = useMutation({
    mutationFn: () =>
      appointmentsApi.book({
        doctorId,
        startsAt,
        patientNote: note.trim() || undefined,
      }),
    onSuccess: async (appointment) => {
      await queryClient.invalidateQueries({ queryKey: ['appointments'] });
      router.push(`/patient/appointments/${appointment.id}?confirmed=1`);
    },
    onError: () => queryClient.invalidateQueries({ queryKey: ['slots', doctorId] }),
  });

  if (!startsAt) {
    return <p className="text-ink-muted mt-6">Choisissez un créneau.</p>;
  }

  if (!user) {
    return (
      <Link
        href={`/login?next=${encodeURIComponent(`/doctors/${doctorId}`)}`}
        className="border-brand text-brand mt-6 flex min-h-12 items-center justify-center rounded-[10px] border-[1.5px] font-semibold"
      >
        Se connecter pour réserver
      </Link>
    );
  }

  if (user.role !== 'PATIENT') {
    return <p className="mt-6">Seuls les patients peuvent prendre rendez-vous.</p>;
  }

  return (
    <div className="mt-6 flex flex-col gap-3">
      <p className="font-semibold">{formatDateTime(startsAt)}</p>
      <label className="flex flex-col gap-1 text-sm font-semibold">
        Note pour le médecin (facultatif)
        <textarea
          value={note}
          onChange={(event) => setNote(event.target.value)}
          maxLength={500}
          rows={3}
          className="border-line rounded-lg border bg-white p-3 text-base font-normal"
        />
      </label>
      {book.error && <FormAlert message={errorMessage(book.error)} />}
      <Button className="h-12" disabled={book.isPending} onClick={() => book.mutate()}>
        Confirmer le rendez-vous
      </Button>
    </div>
  );
}
