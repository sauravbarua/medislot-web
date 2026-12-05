import { PageBand } from '@/components/layout/page-band';
import { AppointmentDetail } from '@/features/appointments/components/appointment-detail';

export default async function AppointmentPage({
  params,
  searchParams,
}: PageProps<'/patient/appointments/[id]'>) {
  const [{ id }, { confirmed }] = await Promise.all([params, searchParams]);

  return (
    <main>
      <PageBand>
        <h1 className="font-display text-4xl font-bold">Mon rendez-vous</h1>
      </PageBand>
      <div className="mx-auto max-w-2xl px-6 pt-8">
        <AppointmentDetail id={id} confirmed={confirmed === '1'} />
      </div>
    </main>
  );
}
