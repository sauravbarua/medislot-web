import Link from 'next/link';
import { Icon } from '@/components/shared/icon';
import type { Specialty } from '../api/get-home-data';

export function SpecialtySection({ specialties }: { specialties: Specialty[] }) {
  return (
    <section id="specialites" className="mx-auto max-w-[1100px] px-6 pt-16">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
        <h2 className="font-display max-w-lg text-3xl font-bold">
          Quel que soit votre besoin, il y a un spécialiste.
        </h2>
        <Link href="/search" className="text-brand font-semibold hover:underline">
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
                <span className="bg-tint flex size-11 shrink-0 items-center justify-center rounded-[10px]">
                  <Icon name="plus" />
                </span>
                {specialty.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
