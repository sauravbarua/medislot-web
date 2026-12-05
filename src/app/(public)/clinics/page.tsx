import type { Metadata } from 'next';
import Link from 'next/link';
import { PageBand } from '@/components/layout/page-band';
import { getHomeData } from '@/features/search/api/get-home-data';
import { readParam } from '@/features/search/api/read-param';

export const metadata: Metadata = { title: 'Nos cabinets' };

export default async function ClinicsPage({ searchParams }: PageProps<'/clinics'>) {
  const city = readParam((await searchParams).city);
  const { clinics, cities } = await getHomeData();
  const shown = city ? clinics.filter((clinic) => clinic.city === city) : clinics;

  return (
    <main>
      <PageBand>
        <h1 className="font-display text-4xl font-bold">Nos cabinets</h1>
      </PageBand>
      <div className="mx-auto max-w-[1100px] px-6 pt-8">
        <nav aria-label="Filtrer par ville" className="flex flex-wrap gap-2">
          {['', ...cities].map((name) => (
            <Link
              key={name}
              href={name ? `/clinics?city=${encodeURIComponent(name)}` : '/clinics'}
              aria-current={name === city ? 'page' : undefined}
              className="border-brand text-brand aria-[current=page]:bg-brand flex min-h-11 items-center rounded-full border px-4 aria-[current=page]:text-white"
            >
              {name || 'Toutes les villes'}
            </Link>
          ))}
        </nav>
        {shown.length === 0 && <p className="mt-6">Aucun cabinet à afficher.</p>}
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((clinic) => (
            <li key={clinic.id} className="border-line rounded-[14px] border p-5">
              <h2 className="font-display text-xl font-bold">{clinic.name}</h2>
              <address className="text-ink-muted mt-2 not-italic">
                {clinic.address}
                <br />
                {clinic.postalCode} {clinic.city}
              </address>
              <a href={`tel:${clinic.phone}`} className="text-brand mt-2 block underline">
                {clinic.phone}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
