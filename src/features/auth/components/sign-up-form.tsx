'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { errorMessage } from '@/lib/error-messages-fr';
import { authApi } from '../api/auth-api';
import { signUpSchema, type SignUpValues } from '../schemas/sign-up.schema';
import { FormAlert } from './form-alert';
import { FormField } from './form-field';
import { GoogleButton } from './google-button';

export function SignUpForm() {
  const router = useRouter();
  const form = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      confirmsAdult: false,
    },
  });
  const confirmsAdult = useWatch({ control: form.control, name: 'confirmsAdult' });
  const signUp = useMutation({
    mutationFn: ({ firstName, lastName, email, password }: SignUpValues) =>
      authApi.signUp({ firstName, lastName, email, password }),
    onSuccess: (_, values) =>
      router.push(`/verify-email?email=${encodeURIComponent(values.email)}`),
  });
  const { errors } = form.formState;

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="font-display text-2xl font-bold">Vos informations</h2>
        <p className="text-ink-muted text-sm">Tous les champs sont obligatoires.</p>
      </div>
      <form
        noValidate
        className="flex flex-col gap-5"
        onSubmit={form.handleSubmit((values) => signUp.mutate(values))}
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField
            label="Prénom"
            autoComplete="given-name"
            error={errors.firstName?.message}
            {...form.register('firstName')}
          />
          <FormField
            label="Nom"
            autoComplete="family-name"
            error={errors.lastName?.message}
            {...form.register('lastName')}
          />
        </div>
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
          autoComplete="new-password"
          hint="8 caractères minimum."
          error={errors.password?.message}
          {...form.register('password')}
        />
        <div>
          <div className="flex items-center gap-3">
            <Controller
              control={form.control}
              name="confirmsAdult"
              render={({ field }) => (
                <Checkbox
                  id="confirmsAdult"
                  checked={field.value}
                  onCheckedChange={(value) => field.onChange(value === true)}
                />
              )}
            />
            <Label htmlFor="confirmsAdult">Je confirme avoir 18 ans ou plus.</Label>
          </div>
          {errors.confirmsAdult && (
            <p className="mt-2 text-sm text-red-700">{errors.confirmsAdult.message}</p>
          )}
        </div>
        <FormAlert message={signUp.error ? errorMessage(signUp.error) : undefined} />
        <Button
          type="submit"
          disabled={signUp.isPending}
          className="bg-brand hover:bg-brand-hover h-12 text-base text-white"
        >
          Créer mon compte
        </Button>
      </form>
      <GoogleButton confirmsAdult={confirmsAdult} disabled={!confirmsAdult} />
      <p className="text-ink-muted text-sm">
        Pour utiliser Google, cochez d’abord la case ci-dessus.
      </p>
      <p className="border-line text-ink-muted border-t pt-5 text-center">
        Vous avez déjà un compte ?{' '}
        <Link href="/login" className="text-brand font-semibold hover:underline">
          Se connecter
        </Link>
      </p>
    </div>
  );
}
