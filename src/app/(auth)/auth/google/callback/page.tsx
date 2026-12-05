import { Suspense } from 'react';
import { AuthShell } from '@/features/auth/components/auth-shell';
import { GoogleCallback } from '@/features/auth/components/google-callback';

export default function GoogleCallbackPage() {
  return (
    <AuthShell title="Connexion Google" lead="Finalisation de votre connexion.">
      <Suspense>
        <GoogleCallback />
      </Suspense>
    </AuthShell>
  );
}
