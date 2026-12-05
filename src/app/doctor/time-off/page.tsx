import { AreaHeading } from '@/components/layout/area-heading';
import { TimeOff } from '@/features/availability/components/time-off';

export default function TimeOffPage() {
  return (
    <>
      <AreaHeading
        title="Jours de congé"
        lead="Bloquez une journée ou une partie de journée."
      />
      <TimeOff />
    </>
  );
}
