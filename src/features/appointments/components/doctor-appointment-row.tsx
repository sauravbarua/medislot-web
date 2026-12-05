import { formatDateTime, STATUS_LABEL } from '../api/appointment-state';
import type { DoctorAppointment } from '../api/doctor-appointments-api';

export function DoctorAppointmentRow({
  appointment,
  upcoming,
}: {
  appointment: DoctorAppointment;
  upcoming: boolean;
}) {
  const { patient, status, patientNote } = appointment;
  const label = upcoming
    ? 'À venir'
    : STATUS_LABEL[status === 'CANCELLED' ? 'CANCELLED' : 'COMPLETED'];

  return (
    <li className="border-line flex flex-wrap items-start justify-between gap-3 border-b py-4 last:border-b-0">
      <div>
        <p className="font-display text-lg font-bold">
          {formatDateTime(appointment.startsAt)}
        </p>
        <p className="font-semibold">
          {patient.firstName} {patient.lastName}
        </p>
        {patient.phone ? (
          <a href={`tel:${patient.phone}`} className="text-brand underline">
            {patient.phone}
          </a>
        ) : (
          <p className="text-ink-muted">Téléphone non renseigné</p>
        )}
        <p className="mt-1">{patientNote ?? 'Aucune note'}</p>
      </div>
      <span
        className={`rounded-full px-3 py-1 text-sm font-semibold ${
          status === 'CANCELLED' ? 'bg-red-50 text-red-800' : 'bg-tint'
        }`}
      >
        {label}
      </span>
    </li>
  );
}
