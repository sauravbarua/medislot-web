import Link from 'next/link';
import type { Appointment } from '../api/appointments-api';
import { canCancel, formatDateTime, STATUS_LABEL } from '../api/appointment-state';

const BUTTON =
  'flex min-h-11 items-center justify-center rounded-[10px] border-[1.5px] px-4 font-semibold';

export function AppointmentCard({
  appointment,
  upcoming,
  now,
}: {
  appointment: Appointment;
  upcoming: boolean;
  now: number;
}) {
  const { doctor, specialty, clinic } = appointment;
  const name = `Dr ${doctor.firstName} ${doctor.lastName}`;
  const cancellable = canCancel(appointment, now);

  return (
    <li className="border-line flex flex-wrap items-start justify-between gap-4 rounded-xl border p-4">
      <div className="flex-1 basis-60">
        <h3 className="font-display text-xl font-bold">
          {formatDateTime(appointment.startsAt)}
        </h3>
        <p className="font-semibold">
          {name} · {specialty.name}
        </p>
        <p className="text-ink-muted">
          {clinic.name}, {clinic.city}
        </p>
        <p className="text-ink-muted mt-1 text-sm">
          {!upcoming
            ? STATUS_LABEL[appointment.status]
            : cancellable
              ? 'Un e-mail de rappel est envoyé 24 heures avant.'
              : 'Le délai d’annulation en ligne est dépassé. Appelez le cabinet.'}
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        {upcoming ? (
          <>
            <Link
              href={`/doctors/${doctor.id}`}
              className={`${BUTTON} border-brand text-brand`}
            >
              Voir la fiche
            </Link>
            {cancellable ? (
              <Link
                href={`/patient/appointments/${appointment.id}`}
                aria-label={`Annuler le rendez-vous avec ${name}`}
                className={`${BUTTON} border-red-700 text-red-700`}
              >
                Annuler
              </Link>
            ) : (
              <button
                type="button"
                disabled
                className={`${BUTTON} border-line opacity-60`}
              >
                Annuler
              </button>
            )}
          </>
        ) : (
          <Link
            href={`/doctors/${doctor.id}`}
            className={`${BUTTON} border-brand text-brand`}
          >
            Reprendre rendez-vous
          </Link>
        )}
      </div>
    </li>
  );
}
