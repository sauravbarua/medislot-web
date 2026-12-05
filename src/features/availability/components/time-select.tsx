import type { ComponentProps } from 'react';

// Every half hour from 06:00 to 22:00.
const TIMES = Array.from({ length: 33 }, (_, index) => {
  const minutes = 6 * 60 + index * 30;
  const hour = String(Math.floor(minutes / 60)).padStart(2, '0');
  return `${hour}:${minutes % 60 === 0 ? '00' : '30'}`;
});

export function TimeSelect(props: ComponentProps<'select'>) {
  return (
    <select
      {...props}
      className="border-line min-h-11 rounded-lg border bg-white px-3 font-normal"
    >
      {TIMES.map((time) => (
        <option key={time} value={time}>
          {time}
        </option>
      ))}
    </select>
  );
}
