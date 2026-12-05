import { AreaHeading } from '@/components/layout/area-heading';
import { AdminDashboard } from '@/features/dashboard/components/admin-dashboard';

export default function AdminPage() {
  return (
    <>
      <AreaHeading
        area="Administration"
        title="Tableau de bord"
        lead="Utilisateurs, rendez-vous et activité de la plateforme."
      />
      <AdminDashboard />
    </>
  );
}
