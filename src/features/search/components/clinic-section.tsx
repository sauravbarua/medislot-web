import Link from 'next/link';
import { Icon } from '@/components/shared/icon';
import type { Clinic } from '../api/get-home-data';

export function ClinicSection({ clinics }: { clinics: Clinic[] }) {
  const counts = new Map<string, number>();
  for (const clinic of clinics) {
    counts.set(clinic.city, (counts.get(clinic.city) ?? 0) + 1);
  }
  const cities = [...counts].sort(([a], [b]) => a.localeCompare(b, 'fr'));

  return (
    <section id="cabinets" className="mx-auto max-w-[1100px] px-6 pt-16">
      <h2 className="font-display mb-7 text-3xl font-bold">Nos cabinets</h2>
      {cities.length === 0 ? (
        <p className="text-ink-muted">Les cabinets sont momentanément indisponibles.</p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cities.map(([city, count]) => (
            <li key={city}>
              <Link
                href={`/clinics?city=${encodeURIComponent(city)}`}
                className="border-line hover:border-brand flex h-full flex-col gap-1.5 rounded-[14px] border p-5"
              >
                <Icon name="pin" size={28} />
                <strong className="font-display text-xl">{city}</strong>
                <span className="text-ink-muted">
                  {count} {count > 1 ? 'cabinets' : 'cabinet'}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
