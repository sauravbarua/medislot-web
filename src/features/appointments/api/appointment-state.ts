interface Timed {
  status: string;
  startsAt: string;
  endsAt: string;
  cancellableUntil: string;
}

const dateTime = new Intl.DateTimeFormat('fr-FR', {
  timeZone: 'Europe/Paris',
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
});

export const formatDateTime = (iso: string) => dateTime.format(new Date(iso));

export const STATUS_LABEL: Record<string, string> = {
  CONFIRMED: 'Confirmé',
  COMPLETED: 'Terminé',
  CANCELLED: 'Annulé',
};

export const isUpcoming = (item: Pick<Timed, 'status' | 'endsAt'>, now: number) =>
  item.status === 'CONFIRMED' && Date.parse(item.endsAt) > now;

export const canCancel = (item: Timed, now: number) =>
  item.status === 'CONFIRMED' && Date.parse(item.cancellableUntil) > now;

export function splitAppointments<T extends Timed>(items: T[], now: number) {
  return {
    upcoming: items
      .filter((item) => isUpcoming(item, now))
      .sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt)),
    past: items.filter((item) => !isUpcoming(item, now)),
  };
}
