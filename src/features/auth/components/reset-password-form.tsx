'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useRouter, useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { errorMessage } from '@/lib/error-messages-fr';
import { authApi } from '../api/auth-api';
import {
  resetPasswordSchema,
  type ResetPasswordValues,
} from '../schemas/reset-password.schema';
import { FormAlert } from './form-alert';
import { FormField } from './form-field';

export function ResetPasswordForm() {
  const router = useRouter();
  const params = useSearchParams();
  const form = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { email: params.get('email') ?? '', code: '', password: '' },
  });
  const reset = useMutation({
    mutationFn: authApi.resetPassword,
    onSuccess: () => router.replace('/login?reset=1'),
  });
  const { errors } = form.formState;

  return (
    <form
      noValidate
      className="flex flex-col gap-5"
      onSubmit={form.handleSubmit((values) => reset.mutate(values))}
    >
      <FormAlert tone="info" message="Si l’adresse est éligible, un code a été envoyé." />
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
      <FormField
        label="Nouveau mot de passe"
        type="password"
        autoComplete="new-password"
        hint="8 caractères minimum."
        error={errors.password?.message}
        {...form.register('password')}
      />
      <FormAlert message={reset.error ? errorMessage(reset.error) : undefined} />
      <Button
        type="submit"
        disabled={reset.isPending}
        className="bg-brand hover:bg-brand-hover h-12 text-base text-white"
      >
        Changer le mot de passe
      </Button>
    </form>
  );
}
