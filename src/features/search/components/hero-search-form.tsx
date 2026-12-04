import { Icon } from '@/components/shared/icon';
import type { Specialty } from '../api/get-home-data';

const FIELD = 'flex min-h-14 flex-1 basis-52 items-center gap-3 px-4';
const SELECT = 'text-navy w-full min-w-0 bg-transparent py-3';

export function HeroSearchForm({
  specialties,
  cities,
}: {
  specialties: Specialty[];
  cities: string[];
}) {
  return (
    <form
      action="/search"
      method="get"
      role="search"
      className="ring-navy flex w-full max-w-3xl flex-wrap rounded-[32px] bg-white p-2 ring-4"
    >
      <label className={FIELD}>
        <Icon name="search" size={20} className="text-navy" />
        <span className="sr-only">Spécialité</span>
        <select name="specialty" defaultValue="" className={SELECT}>
          <option value="">Spécialité</option>
          {specialties.map((specialty) => (
            <option key={specialty.id} value={specialty.slug}>
              {specialty.name}
            </option>
          ))}
        </select>
      </label>
      <label className={FIELD}>
        <Icon name="pin" size={20} className="text-navy" />
        <span className="sr-only">Où ?</span>
        <select name="city" defaultValue="" className={SELECT}>
          <option value="">Où ?</option>
          {cities.map((city) => (
            <option key={city} value={city}>
              {city}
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
