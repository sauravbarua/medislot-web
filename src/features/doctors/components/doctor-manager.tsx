'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { Pager } from '@/components/shared/pager';
import { Button } from '@/components/ui/button';
import { FormAlert } from '@/features/auth/components/form-alert';
import { errorMessage } from '@/lib/error-messages-fr';
import { adminDoctorsApi, DOCTOR_PAGE_SIZE } from '../api/admin-doctors-api';
import { DoctorForm } from './doctor-form';

export function DoctorManager() {
  const queryClient = useQueryClient();
  const [page, setPage] = useState(1);
  const list = useQuery({
    queryKey: ['admin', 'doctors', page],
    queryFn: () => adminDoctorsApi.list(page),
  });
  const toggle = useMutation({
    mutationFn: adminDoctorsApi.setActive,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin', 'doctors'] }),
  });
  const failure = list.error ?? toggle.error;

  return (
    <>
      <FormAlert
        tone="info"
        message="Désactiver un médecin bloque sa connexion et les nouvelles réservations. Ses rendez-vous à venir sont conservés."
      />
      <div className="grid items-start gap-8 xl:grid-cols-[minmax(0,1fr)_22rem]">
        <section className="border-line rounded-xl border p-6">
          <h2 className="font-display text-2xl font-bold">Médecins</h2>
          {list.isPending && <p role="status">Chargement…</p>}
          {failure && <FormAlert message={errorMessage(failure)} />}
          <ul>
            {list.data?.items.map((item) => {
              const name = `Dr ${item.firstName} ${item.lastName}`;
              const action = item.isActive ? 'Désactiver' : 'Activer';
              return (
                <li
                  key={item.id}
                  className="border-line flex flex-wrap items-center justify-between gap-3 border-b py-4 last:border-b-0"
                >
                  <div>
                    <p className="font-semibold">{name}</p>
                    <p className="text-ink-muted text-sm">
                      {item.specialty.name} · {item.clinic.name}
                    </p>
                    <p className="text-ink-muted text-sm">{item.email}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="border-line rounded-full border px-3 text-sm">
                      {item.isActive ? 'Actif' : 'Désactivé'}
                    </span>
                    <Button
                      variant={item.isActive ? 'outline' : 'default'}
                      className={
                        item.isActive ? 'border-red-700 text-red-700' : undefined
                      }
                      aria-label={`${action} ${name}`}
                      disabled={toggle.isPending}
                      onClick={() => {
                        if (!item.isActive || window.confirm(`Désactiver ${name} ?`)) {
                          toggle.mutate({ id: item.id, active: !item.isActive });
                        }
                      }}
                    >
                      {action}
                    </Button>
                  </div>
                </li>
              );
            })}
          </ul>
          <Pager
            page={page}
            pageSize={DOCTOR_PAGE_SIZE}
            total={list.data?.total ?? 0}
            onChange={setPage}
          />
        </section>
        <DoctorForm />
      </div>
    </>
  );
}
