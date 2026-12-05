import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { SideNav } from '@/components/layout/side-nav';
import { SiteHeader } from '@/components/layout/site-header';
import { RoleGuard } from '@/features/auth/components/role-guard';

export const metadata: Metadata = { title: 'Espace médecin' };

const LINKS = [
  ['/doctor', 'Tableau de bord'],
  ['/doctor/appointments', 'Rendez-vous'],
  ['/doctor/availability', 'Disponibilités'],
  ['/doctor/time-off', 'Jours de congé'],
  ['/doctor/profile', 'Mon profil'],
] as const;

export default function DoctorLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="bg-brand text-white">
        <SiteHeader />
      </div>
      <RoleGuard role="DOCTOR">
        <div className="mx-auto grid max-w-[1100px] items-start gap-6 px-6 py-8 lg:grid-cols-[16rem_minmax(0,1fr)]">
          <SideNav label="Navigation de l’espace médecin" links={LINKS} />
          <main className="flex min-w-0 flex-col gap-8">{children}</main>
        </div>
      </RoleGuard>
    </>
  );
}
