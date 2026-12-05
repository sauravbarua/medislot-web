import { AreaHeading } from '@/components/layout/area-heading';
import { SpecialtyManager } from '@/features/specialties/components/specialty-manager';

export default function AdminSpecialtiesPage() {
  return (
    <>
      <AreaHeading
        area="Administration"
        title="Spécialités"
        lead="Créez, modifiez et supprimez les spécialités."
      />
      <SpecialtyManager />
    </>
  );
}
