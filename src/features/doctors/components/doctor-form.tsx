'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { FormAlert } from '@/features/auth/components/form-alert';
import { FormField } from '@/features/auth/components/form-field';
import { errorMessage } from '@/lib/error-messages-fr';
import { adminDoctorsApi } from '../api/admin-doctors-api';
import { doctorSchema, type DoctorValues } from '../schemas/doctor.schema';

const SELECT = 'border-line min-h-11 rounded-lg border bg-white px-3 font-normal';

export function DoctorForm() {
  const queryClient = useQueryClient();
  const { register, handleSubmit, reset, formState } = useForm<DoctorValues>({
    resolver: zodResolver(doctorSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      specialtyId: '',
      clinicId: '',
    },
  });
  const specialties = useQuery({
    queryKey: ['admin', 'specialties'],
    queryFn: adminDoctorsApi.specialties,
  });
  const clinics = useQuery({
    queryKey: ['admin', 'active-clinics'],
    queryFn: adminDoctorsApi.clinics,
    staleTime: 0,
  });
  const create = useMutation({
    mutationFn: adminDoctorsApi.create,
    onSuccess: () => {
      reset();
      return queryClient.invalidateQueries({ queryKey: ['admin', 'doctors'] });
    },
  });
  const failure = create.error ?? specialties.error ?? clinics.error;
  const { errors } = formState;

  return (
    <form
      noValidate
      onSubmit={handleSubmit((values) => create.mutate(values))}
      className="border-line flex flex-col gap-4 rounded-xl border p-6"
    >
      <h2 className="font-display text-2xl font-bold">Ajouter un médecin</h2>
      <FormField
        label="Prénom"
        error={errors.firstName?.message}
        {...register('firstName')}
      />
      <FormField label="Nom" error={errors.lastName?.message} {...register('lastName')} />
      <FormField
        label="Adresse e-mail"
        type="email"
        autoComplete="off"
        error={errors.email?.message}
        {...register('email')}
      />
      <label className="flex flex-col gap-1 font-semibold">
        Spécialité
        <select className={SELECT} {...register('specialtyId')}>
          <option value="">Choisir…</option>
          {specialties.data?.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
      </label>
      <FormAlert message={errors.specialtyId?.message} />
      <label className="flex flex-col gap-1 font-semibold">
        Clinique
        <select className={SELECT} {...register('clinicId')}>
          <option value="">Choisir…</option>
          {clinics.data?.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}, {item.city}
            </option>
          ))}
        </select>
      </label>
      <FormAlert message={errors.clinicId?.message} />
      <p className="text-ink-muted text-sm">
        Le médecin reçoit un e-mail pour définir lui-même son mot de passe. La spécialité
        et la clinique ne pourront plus être modifiées.
      </p>
      {failure && <FormAlert message={errorMessage(failure)} />}
      {create.isSuccess && <FormAlert tone="info" message="Compte créé." />}
      <Button type="submit" className="h-12" disabled={create.isPending}>
        Créer le compte
      </Button>
    </form>
  );
}
