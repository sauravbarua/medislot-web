import { connection } from 'next/server';
import { getHomeData } from '@/features/search/api/get-home-data';
import { CaregiverSection } from '@/features/search/components/caregiver-section';
import { ClinicSection } from '@/features/search/components/clinic-section';
import { HeroSection } from '@/features/search/components/hero-section';
import { HowItWorksSection } from '@/features/search/components/how-it-works-section';
import { PrivacySection } from '@/features/search/components/privacy-section';
import { SpecialtySection } from '@/features/search/components/specialty-section';

export default async function HomePage() {
  await connection();
  const { specialties, cities, clinics } = await getHomeData();

  return (
    <main>
      <HeroSection specialties={specialties} cities={cities} />
      <HowItWorksSection />
      <SpecialtySection specialties={specialties} />
      <ClinicSection clinics={clinics} />
      <PrivacySection />
      <CaregiverSection />
    </main>
  );
}
