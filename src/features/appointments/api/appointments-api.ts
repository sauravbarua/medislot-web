import { browserApi } from '@/lib/api/browser-client';
import type { paths } from '@/lib/api/schema';
import { unwrap } from '@/lib/api/unwrap';

export type Appointment =
  paths['/api/v1/appointments/{id}']['get']['responses'][200]['content']['application/json'];

export const appointmentsApi = {
  list: () =>
    unwrap(
      browserApi.GET('/api/v1/appointments', {
        params: { query: { page: 1, pageSize: 50 } },
      }),
    ),
  get: (id: string) =>
    unwrap(browserApi.GET('/api/v1/appointments/{id}', { params: { path: { id } } })),
  book: (body: { doctorId: string; startsAt: string; patientNote?: string }) =>
    unwrap(browserApi.POST('/api/v1/appointments', { body })),
  cancel: (id: string) =>
    unwrap(
      browserApi.POST('/api/v1/appointments/{id}/cancel', { params: { path: { id } } }),
    ),
};
