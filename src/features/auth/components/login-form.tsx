'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { ApiError } from '@/lib/api/api-error';
import { errorMessage } from '@/lib/error-messages-fr';
import { authApi } from '../api/auth-api';
import { HOME_PATH } from '../api/home-path';
import { safeNextPath } from '../api/safe-next-path';
import { loginSchema, type LoginValues } from '../schemas/login.schema';
import { FormAlert } from './form-alert';
import { FormField } from './form-field';
import { GoogleButton } from './google-button';

export function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const queryClient = useQueryClient();
  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });
  const login = useMutation({
    mutationFn: authApi.login,
    onSuccess: ({ user }) => {
      queryClient.clear();
      router.replace(safeNextPath(params.get('next')) ?? HOME_PATH[user.role]);
    },
    onError: (error, values) => {
      if (error instanceof ApiError && error.code === 'EMAIL_NOT_VERIFIED') {
        router.push(`/verify-email?email=${encodeURIComponent(values.email)}`);
      }
    },
  });
  const { errors } = form.formState;

  return (
    <div className="flex flex-col gap-5">
      <h2 className="font-display text-2xl font-bold">Accédez à votre espace</h2>
      {params.get('reset') && (
        <FormAlert tone="info" message="Mot de passe modifié. Connectez-vous." />
      )}
      {params.get('verified') && (
        <FormAlert tone="info" message="Adresse vérifiée. Connectez-vous." />
      )}
      <form
        noValidate
        className="flex flex-col gap-5"
        onSubmit={form.handleSubmit((values) => login.mutate(values))}
      >
        <FormField
          label="Adresse e-mail"
          type="email"
          autoComplete="email"
          error={errors.email?.message}
          {...form.register('email')}
        />
        <FormField
          label="Mot de passe"
          type="password"
          autoComplete="current-password"
          error={errors.password?.message}
          {...form.register('password')}
        />
        <Link href="/forgot-password" className="text-brand text-sm hover:underline">
          Mot de passe oublié ?
        </Link>
        <FormAlert message={login.error ? errorMessage(login.error) : undefined} />
        <Button
          type="submit"
          disabled={login.isPending}
          className="bg-brand hover:bg-brand-hover h-12 text-base text-white"
        >
          Se connecter
        </Button>
      </form>
      <GoogleButton />
      <p className="border-line text-ink-muted border-t pt-5 text-center">
        Pas encore de compte ?{' '}
        <Link href="/sign-up" className="text-brand font-semibold hover:underline">
          Créer un compte
        </Link>
      </p>
    </div>
  );
}
