import { AreaHeading } from '@/components/layout/area-heading';
import { WeeklyHours } from '@/features/availability/components/weekly-hours';

export default function AvailabilityPage() {
  return (
    <>
      <AreaHeading
        title="Disponibilités de la semaine"
        lead="Définissez vos horaires de travail."
      />
      <WeeklyHours />
    </>
  );
}
