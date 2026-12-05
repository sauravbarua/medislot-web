'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { ImageField } from '@/components/shared/image-field';
import { Button } from '@/components/ui/button';
import { FormAlert } from '@/features/auth/components/form-alert';
import { FormField } from '@/features/auth/components/form-field';
import { errorMessage } from '@/lib/error-messages-fr';
import { adminClinicsApi, type AdminClinic } from '../api/admin-clinics-api';
import { clinicSchema, type ClinicValues } from '../schemas/clinic.schema';

export function ClinicForm({
  current,
  onSaved,
  onCancel,
}: {
  current?: AdminClinic;
  onSaved: () => void;
  onCancel: () => void;
}) {
  const queryClient = useQueryClient();
  const [image, setImage] = useState<File>();
  const { register, handleSubmit, formState } = useForm<ClinicValues>({
    resolver: zodResolver(clinicSchema),
    defaultValues: {
      name: current?.name ?? '',
      address: current?.address ?? '',
      postalCode: current?.postalCode ?? '',
      city: current?.city ?? '',
      phone: current?.phone ?? '',
      isActive: current?.isActive ?? true,
    },
  });
  const save = useMutation({
    mutationFn: adminClinicsApi.save,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['admin', 'clinics'] });
      onSaved();
    },
  });
  const { errors } = formState;

  return (
    <form
      noValidate
      onSubmit={handleSubmit((values) => save.mutate({ id: current?.id, values, image }))}
      className="border-line flex flex-col gap-4 rounded-xl border p-6"
    >
      <h2 className="font-display text-2xl font-bold">
        {current ? 'Modifier la clinique' : 'Ajouter une clinique'}
      </h2>
      <FormField label="Nom" error={errors.name?.message} {...register('name')} />
      <FormField
        label="Adresse"
        error={errors.address?.message}
        {...register('address')}
      />
      <FormField
        label="Code postal"
        inputMode="numeric"
        error={errors.postalCode?.message}
        {...register('postalCode')}
      />
      <FormField label="Ville" error={errors.city?.message} {...register('city')} />
      <FormField
        label="Téléphone"
        type="tel"
        error={errors.phone?.message}
        {...register('phone')}
      />
      <label className="flex min-h-11 items-center gap-3">
        <input type="checkbox" className="h-5 w-5" {...register('isActive')} />
        Clinique active (visible par les patients)
      </label>
      <ImageField onSelect={setImage} />
      {save.error && <FormAlert message={errorMessage(save.error)} />}
      <Button type="submit" className="h-12" disabled={save.isPending}>
        {current ? 'Enregistrer' : 'Créer la clinique'}
      </Button>
      {current && (
        <Button type="button" variant="outline" onClick={onCancel}>
          Annuler
        </Button>
      )}
    </form>
  );
}
