'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { addDays, groupByDay, todayInParis } from '../api/slot-days';
import { useSlots } from '../hooks/use-slots';

export function SlotPicker({ doctorId }: { doctorId: string }) {
  const [today] = useState(() => todayInParis());
  const [from, setFrom] = useState(today);
  const [selected, setSelected] = useState('');
  const { data, isPending, isError, refetch } = useSlots(
    doctorId,
    from,
    addDays(from, 13),
  );
  const days = groupByDay(data ?? []);

  function move(count: number) {
    setSelected('');
    setFrom((current) => addDays(current, count));
  }

  return (
    <section className="border-line rounded-[14px] border bg-white p-6 shadow-xl">
      <h2 className="font-display text-2xl font-bold">Prendre rendez-vous</h2>
      <p className="text-ink-muted text-sm">Horaires à l’heure de Paris.</p>

      <div className="mt-4 flex justify-between gap-3">
        <Button variant="outline" disabled={from <= today} onClick={() => move(-14)}>
          ← Précédent
        </Button>
        <Button variant="outline" onClick={() => move(14)}>
          Suivant →
        </Button>
      </div>

      <div aria-live="polite">
        {isPending && <p className="mt-4">Chargement des créneaux…</p>}
        {isError && (
          <div role="alert" className="mt-4">
            <p>Impossible d’afficher les créneaux.</p>
            <Button variant="outline" onClick={() => void refetch()}>
              Réessayer
            </Button>
          </div>
        )}
        {data && days.length === 0 && (
          <p className="bg-tint mt-4 rounded-lg p-3">
            Aucun créneau disponible sur ces 14 jours.
          </p>
        )}
      </div>

      {days.map((day) => (
        <fieldset key={day.label} className="mt-4">
          <legend className="text-ink-muted text-sm font-semibold">{day.label}</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {day.times.map((slot) => (
              <button
                key={slot.iso}
                type="button"
                aria-pressed={selected === slot.iso}
                aria-label={`${day.label} à ${slot.time}`}
                onClick={() => setSelected(slot.iso)}
                className="border-brand text-brand aria-pressed:bg-brand min-h-11 min-w-20 cursor-pointer rounded-lg border-[1.5px] font-semibold aria-pressed:text-white"
              >
                {slot.time}
              </button>
            ))}
          </div>
        </fieldset>
      ))}

      <Button disabled className="mt-6 h-12 w-full">
        Confirmer le rendez-vous
      </Button>
      <p className="text-ink-muted mt-2 text-center text-sm">
        La réservation en ligne arrive bientôt.
      </p>
    </section>
  );
}
