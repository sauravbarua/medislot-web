import type { Metadata } from 'next';
import { Suspense } from 'react';
import { AuthShell } from '@/features/auth/components/auth-shell';
import { LoginForm } from '@/features/auth/components/login-form';

export const metadata: Metadata = { title: 'Connexion' };

const BENEFITS = [
  ['Réservez facilement', 'Choisissez un créneau libre, confirmé immédiatement.'],
  ['Recevez des rappels', 'Un e-mail la veille de votre rendez-vous.'],
  ['Gérez vos rendez-vous', 'Consultez-les et annulez dans les délais prévus.'],
];

export default function LoginPage() {
  return (
    <AuthShell
      title="Connexion"
      lead="Retrouvez vos rendez-vous et vos soignants."
      aside={
        <>
          <h2 className="font-display text-2xl font-bold">
            Vos rendez-vous au même endroit
          </h2>
          <ul className="mt-6 flex flex-col gap-5">
            {BENEFITS.map(([title, text]) => (
              <li key={title}>
                <strong className="block">{title}</strong>
                <span className="text-ink-muted">{text}</span>
              </li>
            ))}
          </ul>
        </>
      }
    >
      <Suspense>
        <LoginForm />
      </Suspense>
    </AuthShell>
  );
}
