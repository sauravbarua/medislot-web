import type { Metadata } from 'next';
import { Suspense } from 'react';
import { AuthShell } from '@/features/auth/components/auth-shell';
import { VerifyEmailForm } from '@/features/auth/components/verify-email-form';

export const metadata: Metadata = { title: 'Vérification de l’adresse' };

export default function VerifyEmailPage() {
  return (
    <AuthShell title="Vérifiez votre adresse" lead="Saisissez le code reçu par e-mail.">
      <Suspense>
        <VerifyEmailForm />
      </Suspense>
    </AuthShell>
  );
}
