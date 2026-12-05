import Link from 'next/link';
import type { Specialty } from '../api/get-home-data';
import { SpecialtyIcon } from './specialty-icon';

export function SpecialtySection({ specialties }: { specialties: Specialty[] }) {
  return (
    <section id="specialites" className="mx-auto max-w-[1100px] px-6 pt-16">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
        <h2 className="font-display max-w-lg text-3xl font-bold">
          Quel que soit votre besoin, il y a un spécialiste.
        </h2>
        <Link href="/specialties" className="text-brand font-semibold">
          Toutes les spécialités →
        </Link>
      </div>
      {specialties.length === 0 ? (
        <p className="text-ink-muted">
          Les spécialités sont momentanément indisponibles.
        </p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {specialties.slice(0, 8).map((specialty) => (
            <li key={specialty.id}>
              <Link
                href={`/search?specialty=${specialty.slug}`}
                className="border-line hover:border-brand flex h-full items-center gap-3 rounded-[14px] border p-5 font-semibold"
              >
                <SpecialtyIcon imageUrl={specialty.imageUrl} />
                {specialty.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
