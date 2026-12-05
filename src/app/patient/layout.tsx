import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { SiteFooter } from '@/components/layout/site-footer';
import { RoleGuard } from '@/features/auth/components/role-guard';

export const metadata: Metadata = { title: 'Mon espace' };

export default function PatientLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <RoleGuard role="PATIENT">{children}</RoleGuard>
      <SiteFooter />
    </>
  );
}
