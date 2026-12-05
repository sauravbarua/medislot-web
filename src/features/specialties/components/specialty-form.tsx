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
import { adminSpecialtiesApi, type Specialty } from '../api/admin-specialties-api';
import { specialtySchema, type SpecialtyValues } from '../schemas/specialty.schema';

export function SpecialtyForm({
  current,
  onSaved,
  onCancel,
}: {
  current?: Specialty;
  onSaved: () => void;
  onCancel: () => void;
}) {
  const queryClient = useQueryClient();
  const [image, setImage] = useState<File>();
  const { register, handleSubmit, formState } = useForm<SpecialtyValues>({
    resolver: zodResolver(specialtySchema),
    defaultValues: {
      name: current?.name ?? '',
      description: current?.description ?? '',
      synonyms: current?.synonyms.join(', ') ?? '',
    },
  });
  const save = useMutation({
    mutationFn: adminSpecialtiesApi.save,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['admin', 'specialties'] });
      onSaved();
    },
  });
  const { errors } = formState;

  return (
    <form
      noValidate
      onSubmit={handleSubmit((values) => save.mutate({ current, values, image }))}
      className="border-line flex flex-col gap-4 rounded-xl border p-6"
    >
      <h2 className="font-display text-2xl font-bold">
        {current ? 'Modifier la spécialité' : 'Ajouter une spécialité'}
      </h2>
      <FormField label="Nom" error={errors.name?.message} {...register('name')} />
      <label className="flex flex-col gap-1 font-semibold">
        Description
        <textarea
          rows={4}
          maxLength={500}
          className="border-line rounded-lg border bg-white p-3 font-normal"
          {...register('description')}
        />
      </label>
      <FormAlert message={errors.description?.message} />
      <FormField
        label="Synonymes (séparés par des virgules)"
        error={errors.synonyms?.message}
        {...register('synonyms')}
      />
      <ImageField onSelect={setImage} />
      {save.error && <FormAlert message={errorMessage(save.error)} />}
      <Button type="submit" className="h-12" disabled={save.isPending}>
        {current ? 'Enregistrer' : 'Créer la spécialité'}
      </Button>
      {current && (
        <Button type="button" variant="outline" onClick={onCancel}>
          Annuler
        </Button>
      )}
    </form>
  );
}
