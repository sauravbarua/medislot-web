import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { SiteFooter } from '@/components/layout/site-footer';
import { PatientGuard } from '@/features/appointments/components/patient-guard';

export const metadata: Metadata = { title: 'Mon espace' };

export default function PatientLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <PatientGuard>{children}</PatientGuard>
      <SiteFooter />
    </>
  );
}
