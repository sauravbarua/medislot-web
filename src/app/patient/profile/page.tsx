'use client';

import Link from 'next/link';
import { PageBand } from '@/components/layout/page-band';
import { ProfileForm } from '@/features/appointments/components/profile-form';
import { useCurrentUser } from '@/features/auth/hooks/use-current-user';

export default function ProfilePage() {
  const { data: user } = useCurrentUser();

  return (
    <main>
      <PageBand>
        <nav aria-label="Fil d’Ariane" className="text-sm font-semibold">
          <Link href="/patient" className="underline">
            Mon espace
          </Link>{' '}
          / Mon profil
        </nav>
        <h1 className="font-display mt-2 text-4xl font-bold">Mon profil</h1>
      </PageBand>
      <div className="mx-auto max-w-3xl px-6 pt-8">
        {user && <ProfileForm user={user} />}
      </div>
    </main>
  );
}
