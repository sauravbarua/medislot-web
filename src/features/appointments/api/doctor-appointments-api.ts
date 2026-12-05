import { todayInParis } from '@/features/search/api/slot-days';
import { browserApi } from '@/lib/api/browser-client';
import type { paths } from '@/lib/api/schema';
import { unwrap } from '@/lib/api/unwrap';

export type DoctorAppointment =
  paths['/api/v1/doctor/appointments']['get']['responses'][200]['content']['application/json']['items'][number];

export const PAGE_SIZE = 50;

const list = (page: number) =>
  unwrap(
    browserApi.GET('/api/v1/doctor/appointments', {
      params: { query: { page, pageSize: PAGE_SIZE } },
    }),
  );

// The API lists the latest first, so read pages until we pass today.
async function today(): Promise<DoctorAppointment[]> {
  const day = todayInParis();
  const found: DoctorAppointment[] = [];
  for (let page = 1; page <= 5; page += 1) {
    const result = await list(page);
    found.push(
      ...result.items.filter(
        (item) =>
          item.status !== 'CANCELLED' && todayInParis(new Date(item.startsAt)) === day,
      ),
    );
    const last = result.items.at(-1);
    const passed = !last || todayInParis(new Date(last.startsAt)) < day;
    if (passed || page * PAGE_SIZE >= result.total) break;
  }
  return found.reverse();
}

export const doctorAppointmentsApi = { list, today };
