import { AreaHeading } from '@/components/layout/area-heading';
import { DoctorDashboard } from '@/features/dashboard/components/doctor-dashboard';

export default function DoctorPage() {
  return (
    <>
      <AreaHeading title="Tableau de bord" lead="Vos chiffres clés et votre activité." />
      <DoctorDashboard />
    </>
  );
}
