import type { Metadata } from 'next';
import Link from 'next/link';
import { connection } from 'next/server';
import { PageBand } from '@/components/layout/page-band';
import { getHomeData } from '@/features/search/api/get-home-data';
import { SpecialtyIcon } from '@/features/search/components/specialty-icon';

export const metadata: Metadata = { title: 'Toutes les spécialités' };

export default async function SpecialtiesPage() {
  await connection();
  const { specialties } = await getHomeData();

  return (
    <main>
      <PageBand>
        <h1 className="font-display text-4xl font-bold">Toutes les spécialités</h1>
        <p className="mt-3 text-lg">Choisissez une spécialité pour voir les soignants.</p>
      </PageBand>
      <div className="mx-auto max-w-[1100px] px-6 pt-10">
        {specialties.length === 0 && (
          <p>Les spécialités sont momentanément indisponibles.</p>
        )}
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {specialties.map((item) => (
            <li key={item.id}>
              <Link
                href={`/search?specialty=${item.slug}`}
                className="border-line hover:border-brand flex h-full items-center gap-3 rounded-[14px] border p-5 font-semibold"
              >
                <SpecialtyIcon imageUrl={item.imageUrl} />
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
