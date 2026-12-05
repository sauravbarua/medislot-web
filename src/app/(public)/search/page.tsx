import type { Metadata } from 'next';
import Link from 'next/link';
import { PageBand } from '@/components/layout/page-band';
import { getDoctors, PAGE_SIZE } from '@/features/search/api/get-doctors';
import { getHomeData } from '@/features/search/api/get-home-data';
import { readParam } from '@/features/search/api/read-param';
import { DoctorCard } from '@/features/search/components/doctor-card';
import { HeroSearchForm } from '@/features/search/components/hero-search-form';
import { Pagination } from '@/features/search/components/pagination';

export const metadata: Metadata = { title: 'Résultats de recherche' };

export default async function SearchPage({ searchParams }: PageProps<'/search'>) {
  const params = await searchParams;
  const specialty = readParam(params.specialty);
  const city = readParam(params.city);
  const page = Math.min(
    Math.max(Math.trunc(Number(readParam(params.page))) || 1, 1),
    10_000,
  );

  const [{ specialties, cities }, result] = await Promise.all([
    getHomeData(),
    getDoctors({ specialty, city, page }),
  ]);
  const specialtyName = specialties.find((item) => item.slug === specialty)?.name;

  return (
    <main>
      <PageBand>
        <h1 className="font-display mb-6 text-4xl font-bold">Résultats de recherche</h1>
        <HeroSearchForm
          specialties={specialties}
          cities={cities}
          specialty={specialty}
          city={city}
        />
      </PageBand>
      <section className="mx-auto max-w-[1100px] px-6 pt-10">
        <h2 className="font-display text-2xl font-bold">
          {result.total} {result.total > 1 ? 'soignants' : 'soignant'}
          {specialtyName && ` · ${specialtyName}`}
          {city && ` · ${city}`}
        </h2>
        {result.items.length === 0 ? (
          <div className="border-line mt-6 rounded-[14px] border p-10 text-center">
            <p className="font-display text-xl font-bold">
              Aucun résultat pour cette recherche
            </p>
            <p className="text-ink-muted mt-2">Modifiez la spécialité ou la ville.</p>
            <Link href="/specialties" className="text-brand mt-4 inline-block underline">
              Parcourir les spécialités
            </Link>
          </div>
        ) : (
          <ul className="mt-6 flex flex-col gap-5">
            {result.items.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </ul>
        )}
        <Pagination
          page={page}
          pages={Math.ceil(result.total / PAGE_SIZE)}
          specialty={specialty}
          city={city}
        />
      </section>
    </main>
  );
}
