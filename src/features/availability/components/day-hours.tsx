'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { FormAlert } from '@/features/auth/components/form-alert';
import { errorMessage } from '@/lib/error-messages-fr';
import { availabilityApi } from '../api/availability-api';
import { ruleSchema } from '../schemas/rule.schema';
import { TimeSelect } from './time-select';

export function DayHours({
  weekday,
  name,
  rules,
}: {
  weekday: number;
  name: string;
  rules: { id: string; startTime: string; endTime: string }[];
}) {
  const queryClient = useQueryClient();
  const refresh = () => queryClient.invalidateQueries({ queryKey: ['doctor', 'rules'] });
  const [startTime, setStart] = useState('09:00');
  const [endTime, setEnd] = useState('12:00');
  const [invalid, setInvalid] = useState('');
  const add = useMutation({ mutationFn: availabilityApi.addRule, onSuccess: refresh });
  const remove = useMutation({
    mutationFn: availabilityApi.removeRule,
    onSuccess: refresh,
  });
  const failure = add.error ?? remove.error;

  function submit() {
    const result = ruleSchema(rules).safeParse({ startTime, endTime });
    setInvalid(result.success ? '' : (result.error.issues[0]?.message ?? ''));
    if (result.success) add.mutate({ weekday, ...result.data });
  }

  return (
    <li className="border-line flex flex-col gap-2 border-b py-4 last:border-b-0">
      <h3 className="font-semibold">{name}</h3>
      {rules.length === 0 && (
        <p className="text-ink-muted text-sm">Jour non travaillé.</p>
      )}
      <ul className="flex flex-wrap gap-2">
        {rules.map((rule) => (
          <li
            key={rule.id}
            className="bg-tint flex items-center gap-2 rounded-lg px-3 py-1"
          >
            {rule.startTime} – {rule.endTime}
            <button
              type="button"
              aria-label={`Supprimer ${name} ${rule.startTime} à ${rule.endTime}`}
              disabled={remove.isPending}
              onClick={() => remove.mutate(rule.id)}
              className="min-h-9 cursor-pointer px-2 font-bold"
            >
              ×
            </button>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap items-center gap-2">
        <TimeSelect
          aria-label={`${name} : début`}
          value={startTime}
          onChange={(event) => setStart(event.target.value)}
        />
        <TimeSelect
          aria-label={`${name} : fin`}
          value={endTime}
          onChange={(event) => setEnd(event.target.value)}
        />
        <Button variant="outline" disabled={add.isPending} onClick={submit}>
          Ajouter
        </Button>
      </div>
      <FormAlert message={invalid || (failure ? errorMessage(failure) : undefined)} />
    </li>
  );
}
