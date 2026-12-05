import { AreaHeading } from '@/components/layout/area-heading';
import { ClinicManager } from '@/features/clinics/components/clinic-manager';

export default function AdminClinicsPage() {
  return (
    <>
      <AreaHeading
        area="Administration"
        title="Cliniques"
        lead="Créez, modifiez et supprimez les cliniques."
      />
      <ClinicManager />
    </>
  );
}
