'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { errorMessage } from '@/lib/error-messages-fr';
import { authApi } from '../api/auth-api';
import {
  verifyEmailSchema,
  type VerifyEmailValues,
} from '../schemas/verify-email.schema';
import { FormAlert } from './form-alert';
import { FormField } from './form-field';

export function VerifyEmailForm() {
  const router = useRouter();
  const params = useSearchParams();
  const form = useForm<VerifyEmailValues>({
    resolver: zodResolver(verifyEmailSchema),
    defaultValues: { email: params.get('email') ?? '', code: '' },
  });
  const verify = useMutation({
    mutationFn: authApi.verifyEmail,
    onSuccess: () => router.replace('/login?verified=1'),
  });
  const resend = useMutation({ mutationFn: authApi.resendVerification });
  const { errors } = form.formState;
  const failure = verify.error ?? resend.error;

  async function sendAgain() {
    if (await form.trigger('email')) {
      resend.mutate(form.getValues('email').trim());
    }
  }

  return (
    <form
      noValidate
      className="flex flex-col gap-5"
      onSubmit={form.handleSubmit((values) => verify.mutate(values))}
    >
      <FormField
        label="Adresse e-mail"
        type="email"
        autoComplete="email"
        error={errors.email?.message}
        {...form.register('email')}
      />
      <FormField
        label="Code à 6 chiffres"
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={6}
        error={errors.code?.message}
        {...form.register('code')}
      />
      <FormAlert message={failure ? errorMessage(failure) : undefined} />
      {resend.isSuccess && (
        <FormAlert
          tone="info"
          message="Si l’adresse est éligible, un code a été envoyé."
        />
      )}
      <Button
        type="submit"
        disabled={verify.isPending}
        className="bg-brand hover:bg-brand-hover h-12 text-base text-white"
      >
        Vérifier mon adresse
      </Button>
      <Button
        type="button"
        variant="ghost"
        disabled={resend.isPending}
        onClick={sendAgain}
      >
        Renvoyer le code
      </Button>
      <p className="text-ink-muted text-sm">
        Pas de code ? Vérifiez vos courriers indésirables. Si vous avez déjà un compte,{' '}
        <Link href="/login" className="text-brand underline">
          connectez-vous
        </Link>{' '}
        ou{' '}
        <Link href="/forgot-password" className="text-brand underline">
          réinitialisez votre mot de passe
        </Link>
        .
      </p>
    </form>
  );
}
