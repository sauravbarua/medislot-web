'use client';

import { useState } from 'react';
import type { Specialty } from '../api/get-home-data';
import { matchSpecialty } from '../api/match-specialty';

export function SpecialtyCombobox({
  specialties,
  defaultSlug,
}: {
  specialties: Specialty[];
  defaultSlug: string;
}) {
  const [text, setText] = useState(
    specialties.find((item) => item.slug === defaultSlug)?.name ?? '',
  );
  const match = matchSpecialty(specialties, text);

  return (
    <>
      <input
        list="specialty-options"
        aria-label="Spécialité"
        placeholder="Spécialité"
        autoComplete="off"
        value={text}
        onChange={(event) => {
          const value = event.target.value;
          event.target.setCustomValidity(
            !value || matchSpecialty(specialties, value)
              ? ''
              : 'Choisissez une spécialité dans la liste.',
          );
          setText(value);
        }}
        className="text-navy w-full min-w-0 bg-transparent py-3"
      />
      <datalist id="specialty-options">
        {specialties.map((item) => (
          <option key={item.id} value={item.name} />
        ))}
      </datalist>
      <input type="hidden" name="specialty" value={match?.slug ?? ''} />
    </>
  );
}
