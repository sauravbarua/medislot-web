import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageBand } from '@/components/layout/page-band';
import { Avatar } from '@/components/shared/avatar';
import { getDoctor } from '@/features/search/api/get-doctors';
import { SlotPicker } from '@/features/search/components/slot-picker';

export default async function DoctorPage({ params }: PageProps<'/doctors/[id]'>) {
  const doctor = await getDoctor((await params).id);
  if (!doctor) notFound();

  const { clinic, specialty } = doctor;
  const back = `/search?${new URLSearchParams({ specialty: specialty.slug, city: clinic.city })}`;

  return (
    <main>
      <PageBand>
        <Link href={back} className="text-sm underline">
          ← Résultats de recherche
        </Link>
        <div className="mt-5 flex flex-wrap items-center gap-5">
          <Avatar {...doctor} size={96} />
          <div>
            <h1 className="font-display text-4xl font-bold">
              Dr {doctor.firstName} {doctor.lastName}
            </h1>
            <p className="mt-2 text-lg font-semibold">
              {specialty.name} · {clinic.name}, {clinic.city}
            </p>
          </div>
        </div>
      </PageBand>

      <div className="mx-auto grid max-w-[1100px] items-start gap-8 px-6 pt-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="flex flex-col gap-6">
          <section className="border-line rounded-[14px] border p-6">
            <h2 className="font-display text-2xl font-bold">À propos</h2>
            {doctor.bio && <p className="mt-3 leading-relaxed">{doctor.bio}</p>}
            <p className="text-ink-muted mt-3">
              {doctor.yearsOfExperience}{' '}
              {doctor.yearsOfExperience > 1 ? 'années' : 'année'} d’expérience
            </p>
            {doctor.languages.length > 0 && (
              <p className="text-ink-muted">Langues : {doctor.languages.join(', ')}</p>
            )}
          </section>
          <section className="border-line rounded-[14px] border p-6">
            <h2 className="font-display text-2xl font-bold">Informations pratiques</h2>
            <address className="mt-3 leading-relaxed not-italic">
              {clinic.name}
              <br />
              {clinic.address}
              <br />
              {clinic.postalCode} {clinic.city}
              <br />
              <a href={`tel:${clinic.phone}`} className="text-brand underline">
                {clinic.phone}
              </a>
            </address>
          </section>
        </div>
        <SlotPicker doctorId={doctor.id} />
      </div>
    </main>
  );
}
