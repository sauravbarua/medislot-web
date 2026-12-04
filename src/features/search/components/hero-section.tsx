import Image from 'next/image';
import Link from 'next/link';
import { SiteHeader } from '@/components/layout/site-header';
import type { Specialty } from '../api/get-home-data';
import { HeroSearchForm } from './hero-search-form';

const FREQUENT = [
  'Médecin généraliste',
  'Dermatologue',
  'Pédiatre',
  'Ophtalmologue',
  'Cardiologue',
];

export function HeroSection({
  specialties,
  cities,
}: {
  specialties: Specialty[];
  cities: string[];
}) {
  const frequent = FREQUENT.flatMap((name) =>
    specialties.filter((specialty) => specialty.name === name),
  );

  return (
    <div className="bg-brand relative overflow-hidden rounded-b-[40px] text-white">
      <svg
        aria-hidden="true"
        viewBox="0 0 400 400"
        className="pointer-events-none absolute -top-24 -right-20 w-[520px] opacity-10"
      >
        <path
          fill="#fff"
          d="M320 60c50 45 80 120 55 185s-105 120-180 110S50 290 35 215 60 70 135 40s135-25 185 20z"
        />
      </svg>

      <SiteHeader />

      <section className="hero-pad relative z-10 flex flex-col items-center justify-center gap-6 px-6 pt-12 pb-16 text-center">
        <h1 className="font-display max-w-2xl text-4xl leading-tight font-bold md:text-5xl">
          Prenez rendez-vous avec le bon soignant
        </h1>
        <HeroSearchForm specialties={specialties} cities={cities} />
        {frequent.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <span className="text-sm">Recherches fréquentes :</span>
            {frequent.map((specialty) => (
              <Link
                key={specialty.id}
                href={`/search?specialty=${specialty.slug}`}
                className="flex min-h-11 items-center rounded-full border border-white px-4 text-sm font-medium hover:bg-white/15"
              >
                {specialty.name}
              </Link>
            ))}
          </div>
        )}
      </section>

      <div className="absolute right-0 bottom-0 hidden w-[min(36vw,560px)] items-end lg:flex">
        <div
          aria-hidden="true"
          className="absolute inset-x-[6%] bottom-0 h-[70%] rounded-t-full bg-white/10"
        />
        <div
          aria-hidden="true"
          className="bg-accent absolute top-[4%] right-[4%] size-16 rounded-full"
        />
        <Image
          src="/images/medecin-1.webp"
          alt="Médecin souriante en blouse blanche qui salue de la main"
          width={720}
          height={879}
          sizes="(min-width: 1024px) 20vw, 1px"
          loading="eager"
          className="relative h-auto w-[56%]"
        />
        <Image
          src="/images/medecin-2.webp"
          alt="Médecin avec une tablette"
          width={640}
          height={974}
          sizes="(min-width: 1024px) 19vw, 1px"
          loading="eager"
          className="relative -ml-[8%] h-auto w-[52%]"
        />
      </div>
    </div>
  );
}
