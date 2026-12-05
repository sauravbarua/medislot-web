import { browserApi } from '@/lib/api/browser-client';
import { unwrap } from '@/lib/api/unwrap';

export const availabilityApi = {
  rules: () => unwrap(browserApi.GET('/api/v1/doctor/availability/rules')),
  addRule: (body: { weekday: number; startTime: string; endTime: string }) =>
    unwrap(browserApi.POST('/api/v1/doctor/availability/rules', { body })),
  removeRule: (id: string) =>
    unwrap(
      browserApi.DELETE('/api/v1/doctor/availability/rules/{id}', {
        params: { path: { id } },
      }),
    ),
  timeOff: (from: string, to: string) =>
    unwrap(
      browserApi.GET('/api/v1/doctor/availability/exceptions', {
        params: { query: { from, to } },
      }),
    ),
  addTimeOff: (body: {
    date: string;
    startTime: string | null;
    endTime: string | null;
    reason: string;
  }) => unwrap(browserApi.POST('/api/v1/doctor/availability/exceptions', { body })),
  removeTimeOff: (id: string) =>
    unwrap(
      browserApi.DELETE('/api/v1/doctor/availability/exceptions/{id}', {
        params: { path: { id } },
      }),
    ),
};
