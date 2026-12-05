import { AreaHeading } from '@/components/layout/area-heading';
import { DoctorAppointmentList } from '@/features/appointments/components/doctor-appointment-list';

export default function DoctorAppointmentsPage() {
  return (
    <>
      <AreaHeading
        title="Rendez-vous"
        lead="Seuls les patients peuvent annuler un rendez-vous. Horaires à l’heure de Paris."
      />
      <DoctorAppointmentList />
    </>
  );
}
