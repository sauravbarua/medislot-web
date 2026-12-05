'use client';

import { AreaHeading } from '@/components/layout/area-heading';
import { ProfileForm } from '@/features/appointments/components/profile-form';
import { DoctorProfileForm } from '@/features/auth/components/doctor-profile-form';
import { useCurrentUser } from '@/features/auth/hooks/use-current-user';

export default function DoctorProfilePage() {
  const { data: user } = useCurrentUser();

  return (
    <>
      <AreaHeading title="Mon profil" lead="Vos informations et votre profil public." />
      {user && <ProfileForm user={user} />}
      {user?.doctorProfile && <DoctorProfileForm profile={user.doctorProfile} />}
    </>
  );
}
