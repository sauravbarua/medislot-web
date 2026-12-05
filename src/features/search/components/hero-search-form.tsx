import { Icon } from '@/components/shared/icon';
import type { Specialty } from '../api/get-home-data';
import { SpecialtyCombobox } from './specialty-combobox';

const FIELD = 'flex min-h-14 flex-1 basis-52 items-center gap-3 px-4';

export function HeroSearchForm({
  specialties,
  cities,
  specialty = '',
  city = '',
}: {
  specialties: Specialty[];
  cities: string[];
  specialty?: string;
  city?: string;
}) {
  return (
    <form
      key={`${specialty}|${city}`}
      action="/search"
      method="get"
      role="search"
      className="ring-navy flex w-full max-w-3xl flex-wrap rounded-[32px] bg-white p-2 ring-4"
    >
      <div className={FIELD}>
        <Icon name="search" size={20} className="text-navy" />
        <SpecialtyCombobox specialties={specialties} defaultSlug={specialty} />
      </div>
      <label className={FIELD}>
        <Icon name="pin" size={20} className="text-navy" />
        <span className="sr-only">Où ?</span>
        <select
          name="city"
          defaultValue={city}
          className="text-navy w-full min-w-0 bg-transparent py-3"
        >
          <option value="">Où ?</option>
          {cities.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </label>
      <button
        type="submit"
        className="bg-navy hover:bg-navy-hover min-h-14 flex-1 basis-40 cursor-pointer rounded-full font-semibold text-white"
      >
        Rechercher
      </button>
    </form>
  );
}
