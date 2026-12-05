'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import Link from 'next/link';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Avatar } from '@/components/shared/avatar';
import { Button } from '@/components/ui/button';
import type { Profile } from '@/features/auth/api/auth-api';
import { FormAlert } from '@/features/auth/components/form-alert';
import { FormField } from '@/features/auth/components/form-field';
import { errorMessage } from '@/lib/error-messages-fr';
import { updateProfile } from '../api/profile-api';

const MAX_IMAGE_BYTES = 2 * 1024 * 1024;

const name = z.string().trim().min(1, 'Champ obligatoire.').max(80);
const schema = z.object({
  firstName: name,
  lastName: name,
  phone: z
    .string()
    .trim()
    .regex(/^(\+?[\d .-]{6,20})?$/, 'Numéro de téléphone invalide.'),
  city: z.string().trim().max(80),
});

export function ProfileForm({ user }: { user: Profile }) {
  const queryClient = useQueryClient();
  const [image, setImage] = useState<File>();
  const [imageError, setImageError] = useState('');
  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    values: {
      firstName: user.firstName,
      lastName: user.lastName,
      phone: user.phone ?? '',
      city: user.city ?? '',
    },
  });
  const save = useMutation({
    mutationFn: (values: z.infer<typeof schema>) =>
      updateProfile(
        { ...values, phone: values.phone || null, city: values.city || null },
        image,
      ),
    onSuccess: (profile) => {
      setImage(undefined);
      queryClient.setQueryData(['me'], profile);
    },
  });

  function chooseImage(file?: File) {
    const tooBig = Boolean(file && file.size > MAX_IMAGE_BYTES);
    setImageError(tooBig ? 'L’image dépasse 2 Mo.' : '');
    setImage(tooBig ? undefined : file);
  }

  return (
    <div className="flex flex-col gap-8">
      <form
        noValidate
        onSubmit={handleSubmit((values) => save.mutate(values))}
        className="border-line flex flex-col gap-5 rounded-[14px] border p-6"
      >
        <h2 className="font-display text-2xl font-bold">Informations personnelles</h2>
        <div className="flex flex-wrap items-center gap-4">
          <Avatar {...user} size={80} />
          <label className="flex flex-col gap-1 text-sm font-semibold">
            Photo (JPEG, PNG, WebP ou AVIF, 2 Mo maximum)
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              onChange={(event) => chooseImage(event.target.files?.[0])}
            />
          </label>
        </div>
        {imageError && <FormAlert message={imageError} />}
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField
            label="Prénom"
            autoComplete="given-name"
            error={errors.firstName?.message}
            {...register('firstName')}
          />
          <FormField
            label="Nom"
            autoComplete="family-name"
            error={errors.lastName?.message}
            {...register('lastName')}
          />
          <FormField
            label="Téléphone (facultatif)"
            type="tel"
            autoComplete="tel"
            error={errors.phone?.message}
            {...register('phone')}
          />
          <FormField
            label="Ville (facultatif)"
            autoComplete="address-level2"
            error={errors.city?.message}
            {...register('city')}
          />
          <FormField
            label="Adresse e-mail"
            name="email"
            value={user.email}
            hint="L’adresse e-mail ne peut pas être modifiée."
            readOnly
          />
        </div>
        {save.error && <FormAlert message={errorMessage(save.error)} />}
        {save.isSuccess && !isDirty && (
          <FormAlert tone="info" message="Modifications enregistrées." />
        )}
        <Button
          type="submit"
          className="h-12 self-start px-6"
          disabled={save.isPending || (!isDirty && !image)}
        >
          Enregistrer les modifications
        </Button>
      </form>

      <section className="border-line rounded-[14px] border p-6">
        <h2 className="font-display text-2xl font-bold">Mot de passe</h2>
        <p className="my-3">Vous recevrez un code par e-mail.</p>
        <Link
          href={`/forgot-password?email=${encodeURIComponent(user.email)}`}
          className="text-brand underline"
        >
          Réinitialiser mon mot de passe
        </Link>
      </section>
    </div>
  );
}
