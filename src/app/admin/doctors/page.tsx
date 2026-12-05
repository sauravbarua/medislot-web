import { AreaHeading } from '@/components/layout/area-heading';
import { DoctorManager } from '@/features/doctors/components/doctor-manager';

export default function AdminDoctorsPage() {
  return (
    <>
      <AreaHeading
        area="Administration"
        title="Médecins"
        lead="Créez des comptes médecins, activez-les ou désactivez-les."
      />
      <DoctorManager />
    </>
  );
}
