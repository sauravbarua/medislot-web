const TIME_ZONE = 'Europe/Paris';

const isoDay = new Intl.DateTimeFormat('en-CA', {
  timeZone: TIME_ZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});
const dayLabel = new Intl.DateTimeFormat('fr-FR', {
  timeZone: TIME_ZONE,
  weekday: 'short',
  day: 'numeric',
  month: 'short',
});
const timeLabel = new Intl.DateTimeFormat('fr-FR', {
  timeZone: TIME_ZONE,
  hour: '2-digit',
  minute: '2-digit',
});

export const todayInParis = (now = new Date()) => isoDay.format(now);

export function addDays(day: string, count: number): string {
  const date = new Date(`${day}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + count);
  return date.toISOString().slice(0, 10);
}

export function groupByDay(slots: string[]) {
  const days = new Map<string, { iso: string; time: string }[]>();
  for (const iso of slots) {
    const date = new Date(iso);
    const label = dayLabel.format(date);
    days.set(label, [...(days.get(label) ?? []), { iso, time: timeLabel.format(date) }]);
  }
  return [...days].map(([label, times]) => ({ label, times }));
}
