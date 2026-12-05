'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';

const config = {
  count: { label: 'Rendez-vous', theme: { light: '#107aca', dark: '#5aaeec' } },
} satisfies ChartConfig;

const label = new Intl.DateTimeFormat('fr-FR', {
  timeZone: 'UTC',
  day: 'numeric',
  month: 'short',
});

export function DailyChart({ data }: { data: { date: string; count: number }[] }) {
  const rows = data.map((row) => ({ ...row, day: label.format(new Date(row.date)) }));

  return (
    <>
      <ChartContainer config={config} className="mt-4 min-h-[220px] w-full">
        <BarChart accessibilityLayer data={rows}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="day" tickLine={false} />
          <YAxis allowDecimals={false} width={28} />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Bar dataKey="count" fill="var(--color-count)" radius={3} />
        </BarChart>
      </ChartContainer>
      <details className="mt-3">
        <summary className="text-brand cursor-pointer underline">
          Afficher les données sous forme de tableau
        </summary>
        <table className="mt-2 text-sm">
          <thead>
            <tr>
              <th scope="col" className="pr-6 text-left">
                Jour
              </th>
              <th scope="col" className="text-left">
                Rendez-vous
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.date}>
                <th scope="row" className="pr-6 text-left font-normal">
                  {row.day}
                </th>
                <td>{row.count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </>
  );
}
