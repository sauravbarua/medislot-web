'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useRouter, useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { errorMessage } from '@/lib/error-messages-fr';
import { authApi } from '../api/auth-api';
import { emailSchema, type EmailValues } from '../schemas/email.schema';
import { FormAlert } from './form-alert';
import { FormField } from './form-field';

export function ForgotPasswordForm() {
  const router = useRouter();
  const params = useSearchParams();
  const form = useForm<EmailValues>({
    resolver: zodResolver(emailSchema),
    defaultValues: { email: params.get('email') ?? '' },
  });
  const forgot = useMutation({
    mutationFn: ({ email }: EmailValues) => authApi.forgotPassword(email),
    onSuccess: (_, { email }) =>
      router.push(`/reset-password?email=${encodeURIComponent(email)}`),
  });

  return (
    <form
      noValidate
      className="flex flex-col gap-5"
      onSubmit={form.handleSubmit((values) => forgot.mutate(values))}
    >
      <FormField
        label="Adresse e-mail"
        type="email"
        autoComplete="email"
        error={form.formState.errors.email?.message}
        {...form.register('email')}
      />
      <FormAlert message={forgot.error ? errorMessage(forgot.error) : undefined} />
      <Button
        type="submit"
        disabled={forgot.isPending}
        className="bg-brand hover:bg-brand-hover h-12 text-base text-white"
      >
        Recevoir un code
      </Button>
    </form>
  );
}
