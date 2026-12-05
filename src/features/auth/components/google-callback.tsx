'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ApiError } from '@/lib/api/api-error';
import { errorMessage } from '@/lib/error-messages-fr';
import { authApi } from '../api/auth-api';
import { HOME_PATH } from '../api/home-path';
import { FormAlert } from './form-alert';

export function GoogleCallback() {
  const router = useRouter();
  const params = useSearchParams();
  const code = params.get('code');
  const state = params.get('state');
  const sent = useRef(false);
  const [failure, setFailure] = useState<string>();

  useEffect(() => {
    // The state works only once, so never send it twice.
    if (!code || !state || sent.current) return;
    sent.current = true;
    authApi
      .googleCallback({ code, state })
      .then(({ user }) => router.replace(HOME_PATH[user.role]))
      .catch((error: unknown) => {
        const needsAdult = error instanceof ApiError && error.code === 'VALIDATION_ERROR';
        setFailure(
          needsAdult
            ? 'Pour créer un compte avec Google, passez par « Créer un compte » et confirmez avoir 18 ans ou plus.'
            : errorMessage(error),
        );
      });
  }, [code, state, router]);

  const message =
    !code || !state ? 'La connexion Google a été annulée ou a échoué.' : failure;

  if (!message) return <p role="status">Connexion en cours…</p>;

  return (
    <div className="flex flex-col gap-4">
      <FormAlert message={message} />
      <Link href="/login" className="text-brand hover:underline">
        Retour à la connexion
      </Link>
      <Link href="/sign-up" className="text-brand hover:underline">
        Créer un compte
      </Link>
    </div>
  );
}
