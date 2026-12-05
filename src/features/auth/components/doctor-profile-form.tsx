'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { errorMessage } from '@/lib/error-messages-fr';
import type { Profile } from '../api/auth-api';
import { updateDoctorProfile } from '../api/doctor-profile-api';
import { FormAlert } from './form-alert';
import { FormField } from './form-field';

const LANGUAGES = ['Français', 'Anglais', 'Espagnol', 'Arabe', 'Allemand', 'Italien'];

export function DoctorProfileForm({
  profile,
}: {
  profile: NonNullable<Profile['doctorProfile']>;
}) {
  const queryClient = useQueryClient();
  const [bio, setBio] = useState(profile.bio ?? '');
  const [years, setYears] = useState(String(profile.yearsOfExperience));
  const [languages, setLanguages] = useState(profile.languages);
  const save = useMutation({
    mutationFn: updateDoctorProfile,
    onSuccess: (user) => queryClient.setQueryData(['me'], user),
  });
  const yearsValid = /^\d{1,2}$/.test(years) && Number(years) <= 70;
  // Keep any language already saved that is not in the list.
  const options = [...new Set([...LANGUAGES, ...profile.languages])];

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (!yearsValid || languages.length > 10) return;
        save.mutate({
          bio: bio.trim() || null,
          yearsOfExperience: Number(years),
          languages,
        });
      }}
      className="border-line flex flex-col items-start gap-4 rounded-[14px] border p-6"
    >
      <h2 className="font-display text-2xl font-bold">Profil public</h2>
      <p className="text-ink-muted">
        Visible par les patients. Votre e-mail et votre téléphone ne sont jamais affichés.
      </p>
      <label className="flex w-full flex-col gap-1 font-semibold">
        Présentation (2 000 caractères maximum)
        <textarea
          rows={6}
          maxLength={2000}
          value={bio}
          onChange={(event) => setBio(event.target.value)}
          className="border-line rounded-lg border bg-white p-3 font-normal"
        />
      </label>
      <FormField
        label="Années d’expérience"
        name="yearsOfExperience"
        inputMode="numeric"
        value={years}
        onChange={(event) => setYears(event.target.value)}
        error={yearsValid ? undefined : 'Entrez un nombre de 0 à 70.'}
      />
      <fieldset>
        <legend className="font-semibold">Langues parlées (10 maximum)</legend>
        <div className="flex flex-wrap gap-x-6">
          {options.map((language) => (
            <label key={language} className="flex min-h-11 items-center gap-2">
              <input
                type="checkbox"
                className="h-5 w-5"
                checked={languages.includes(language)}
                onChange={(event) =>
                  setLanguages((current) =>
                    event.target.checked
                      ? [...current, language]
                      : current.filter((item) => item !== language),
                  )
                }
              />
              {language}
            </label>
          ))}
        </div>
      </fieldset>
      <p>
        <strong>Spécialité :</strong> {profile.specialty.name}
        <br />
        <strong>Cabinet :</strong> {profile.clinic.name}, {profile.clinic.city}
      </p>
      {save.error && <FormAlert message={errorMessage(save.error)} />}
      {save.isSuccess && <FormAlert tone="info" message="Profil enregistré." />}
      <Button type="submit" className="h-12 px-6" disabled={save.isPending}>
        Enregistrer le profil public
      </Button>
    </form>
  );
}
