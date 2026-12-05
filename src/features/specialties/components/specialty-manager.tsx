'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import Image from 'next/image';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { FormAlert } from '@/features/auth/components/form-alert';
import { errorMessage } from '@/lib/error-messages-fr';
import { adminSpecialtiesApi, type Specialty } from '../api/admin-specialties-api';
import { SpecialtyForm } from './specialty-form';

export function SpecialtyManager() {
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState<Specialty>();
  const [version, setVersion] = useState(0);
  const [saved, setSaved] = useState(false);
  const list = useQuery({
    queryKey: ['admin', 'specialties'],
    queryFn: adminSpecialtiesApi.list,
  });
  const remove = useMutation({
    mutationFn: adminSpecialtiesApi.remove,
    onSuccess: () => {
      setEditing(undefined);
      return queryClient.invalidateQueries({ queryKey: ['admin', 'specialties'] });
    },
  });
  const failure = list.error ?? remove.error;

  const reset = () => {
    setEditing(undefined);
    setVersion((value) => value + 1);
  };

  return (
    <div className="grid items-start gap-8 xl:grid-cols-[minmax(0,1fr)_22rem]">
      <section className="border-line rounded-xl border p-6">
        <h2 className="font-display text-2xl font-bold">Spécialités</h2>
        {list.isPending && <p role="status">Chargement…</p>}
        {failure && <FormAlert message={errorMessage(failure)} />}
        {saved && <FormAlert tone="info" message="Spécialité enregistrée." />}
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {list.data?.map((item) => (
            <li
              key={item.id}
              className="border-line flex flex-col gap-3 rounded-xl border p-5"
            >
              {item.imageUrl && (
                <Image
                  src={item.imageUrl}
                  alt=""
                  width={64}
                  height={64}
                  className="h-16 w-16 rounded-lg object-cover"
                />
              )}
              <p className="font-semibold">{item.name}</p>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant="outline"
                  aria-label={`Modifier ${item.name}`}
                  onClick={() => {
                    setSaved(false);
                    setEditing(item);
                  }}
                >
                  Modifier
                </Button>
                <Button
                  variant="outline"
                  aria-label={`Supprimer ${item.name}`}
                  className="border-red-700 text-red-700"
                  disabled={remove.isPending}
                  onClick={() => {
                    setSaved(false);
                    if (window.confirm(`Supprimer « ${item.name} » ?`))
                      remove.mutate(item.id);
                  }}
                >
                  Supprimer
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <SpecialtyForm
        key={editing?.id ?? `new-${version}`}
        current={editing}
        onCancel={reset}
        onSaved={() => {
          setSaved(true);
          reset();
        }}
      />
    </div>
  );
}
