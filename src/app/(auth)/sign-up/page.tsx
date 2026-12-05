import type { Metadata } from 'next';
import { AuthShell } from '@/features/auth/components/auth-shell';
import { SignUpForm } from '@/features/auth/components/sign-up-form';

export const metadata: Metadata = { title: 'Créer un compte' };

export default function SignUpPage() {
  return (
    <AuthShell
      title="Créer un compte"
      lead="Un compte pour réserver et suivre vos rendez-vous."
    >
      <SignUpForm />
    </AuthShell>
  );
}
