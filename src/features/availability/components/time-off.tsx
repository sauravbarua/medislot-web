'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { FormAlert } from '@/features/auth/components/form-alert';
import { FormField } from '@/features/auth/components/form-field';
import { addDays, todayInParis } from '@/features/search/api/slot-days';
import { errorMessage } from '@/lib/error-messages-fr';
import { availabilityApi } from '../api/availability-api';
import { timeOffSchema, type TimeOffValues } from '../schemas/time-off.schema';
import { TimeSelect } from './time-select';

const dayLabel = new Intl.DateTimeFormat('fr-FR', {
  timeZone: 'UTC',
  weekday: 'short',
  day: 'numeric',
  month: 'short',
  year: 'numeric',
});

export function TimeOff() {
  const queryClient = useQueryClient();
  const refresh = () =>
    queryClient.invalidateQueries({ queryKey: ['doctor', 'time-off'] });
  const [today] = useState(() => todayInParis());
  const { register, handleSubmit, reset, control, formState } = useForm<TimeOffValues>({
    resolver: zodResolver(timeOffSchema),
    defaultValues: {
      date: '',
      wholeDay: true,
      startTime: '14:00',
      endTime: '18:00',
      reason: '',
    },
  });
  const wholeDay = useWatch({ control, name: 'wholeDay' });
  const list = useQuery({
    queryKey: ['doctor', 'time-off'],
    queryFn: () => availabilityApi.timeOff(today, addDays(today, 365)),
  });
  const add = useMutation({
    mutationFn: ({ wholeDay: all, date, startTime, endTime, reason }: TimeOffValues) =>
      availabilityApi.addTimeOff({
        date,
        reason,
        startTime: all ? null : startTime,
        endTime: all ? null : endTime,
      }),
    onSuccess: () => {
      reset();
      return refresh();
    },
  });
  const remove = useMutation({
    mutationFn: availabilityApi.removeTimeOff,
    onSuccess: refresh,
  });
  const failure = add.error ?? remove.error ?? list.error;
  const { errors } = formState;

  return (
    <>
      <FormAlert
        tone="info"
        message="Un congé n’annule pas les rendez-vous déjà pris sur cette période."
      />
      <form
        noValidate
        onSubmit={handleSubmit((values) => add.mutate(values))}
        className="border-line flex flex-col items-start gap-4 rounded-xl border p-6"
      >
        <h2 className="font-display text-2xl font-bold">Bloquer un jour</h2>
        <FormField
          label="Date"
          type="date"
          min={today}
          error={errors.date?.message}
          {...register('date')}
        />
        <label className="flex min-h-11 items-center gap-3">
          <input type="checkbox" className="h-5 w-5" {...register('wholeDay')} />
          Toute la journée
        </label>
        {!wholeDay && (
          <div className="flex flex-wrap gap-4">
            <label className="flex flex-col gap-1 font-semibold">
              Début
              <TimeSelect {...register('startTime')} />
            </label>
            <label className="flex flex-col gap-1 font-semibold">
              Fin
              <TimeSelect {...register('endTime')} />
            </label>
          </div>
        )}
        <FormAlert message={errors.endTime?.message} />
        <FormField
          label="Motif"
          maxLength={200}
          error={errors.reason?.message}
          {...register('reason')}
        />
        <Button type="submit" className="h-12 px-6" disabled={add.isPending}>
          Bloquer
        </Button>
      </form>

      {failure && <FormAlert message={errorMessage(failure)} />}

      <section className="border-line rounded-xl border p-6">
        <h2 className="font-display text-2xl font-bold">Jours bloqués à venir</h2>
        {list.data?.length === 0 && <p className="mt-3">Aucun jour bloqué.</p>}
        <ul>
          {list.data?.map((item) => (
            <li
              key={item.id}
              className="border-line flex flex-wrap items-center justify-between gap-3 border-b py-4 last:border-b-0"
            >
              <div>
                <p className="font-semibold">{dayLabel.format(new Date(item.date))}</p>
                <p className="text-ink-muted text-sm">
                  {item.startTime
                    ? `De ${item.startTime} à ${item.endTime}`
                    : 'Toute la journée'}
                  {' · '}
                  {item.reason}
                </p>
              </div>
              <Button
                variant="outline"
                disabled={remove.isPending}
                onClick={() => remove.mutate(item.id)}
              >
                Supprimer
              </Button>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
