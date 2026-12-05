'use client';

import { AreaHeading } from '@/components/layout/area-heading';
import { ProfileForm } from '@/features/appointments/components/profile-form';
import { useCurrentUser } from '@/features/auth/hooks/use-current-user';

export default function AdminProfilePage() {
  const { data: user } = useCurrentUser();

  return (
    <>
      <AreaHeading
        area="Administration"
        title="Mon profil"
        lead="Vos informations personnelles."
      />
      {user && <ProfileForm user={user} />}
    </>
  );
}
