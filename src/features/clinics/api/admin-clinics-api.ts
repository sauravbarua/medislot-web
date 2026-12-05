import { browserApi } from '@/lib/api/browser-client';
import type { paths } from '@/lib/api/schema';
import { unwrap } from '@/lib/api/unwrap';
import type { ClinicValues } from '../schemas/clinic.schema';

export type AdminClinic =
  paths['/api/v1/admin/clinics']['get']['responses'][200]['content']['application/json']['items'][number];

export const CLINIC_PAGE_SIZE = 20;

function multipart(values: ClinicValues, image?: File) {
  const data = JSON.stringify(values);
  const form = new FormData();
  form.append('data', data);
  if (image) form.append('image', image);
  return { body: { data }, bodySerializer: () => form };
}

export const adminClinicsApi = {
  list: (page: number) =>
    unwrap(
      browserApi.GET('/api/v1/admin/clinics', {
        params: { query: { page, pageSize: CLINIC_PAGE_SIZE } },
      }),
    ),
  save: ({ id, values, image }: { id?: string; values: ClinicValues; image?: File }) =>
    id
      ? unwrap(
          browserApi.PUT('/api/v1/admin/clinics/{id}', {
            params: { path: { id } },
            ...multipart(values, image),
          }),
        )
      : unwrap(browserApi.POST('/api/v1/admin/clinics', multipart(values, image))),
  remove: (id: string) =>
    unwrap(browserApi.DELETE('/api/v1/admin/clinics/{id}', { params: { path: { id } } })),
};
