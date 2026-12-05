import { browserApi } from '@/lib/api/browser-client';
import { unwrap } from '@/lib/api/unwrap';
import type { DoctorValues } from '../schemas/doctor.schema';

export const DOCTOR_PAGE_SIZE = 20;

export const adminDoctorsApi = {
  list: (page: number) =>
    unwrap(
      browserApi.GET('/api/v1/admin/doctors', {
        params: { query: { page, pageSize: DOCTOR_PAGE_SIZE } },
      }),
    ),
  create: (values: DoctorValues) =>
    unwrap(
      browserApi.POST('/api/v1/admin/doctors', {
        body: { ...values, yearsOfExperience: 0, languages: [] },
      }),
    ),
  setActive: ({ id, active }: { id: string; active: boolean }) => {
    const options = { params: { path: { id } } };
    return active
      ? unwrap(browserApi.POST('/api/v1/admin/doctors/{id}/activate', options))
      : unwrap(browserApi.POST('/api/v1/admin/doctors/{id}/deactivate', options));
  },
  specialties: () => unwrap(browserApi.GET('/api/v1/specialties')),
  // Active clinics only: the API refuses an inactive one.
  clinics: () => unwrap(browserApi.GET('/api/v1/clinics')),
};
