import { getServerApi } from '@/lib/api/server-client';
import type { paths } from '@/lib/api/schema';

export type DoctorPage =
  paths['/api/v1/doctors']['get']['responses'][200]['content']['application/json'];
export type Doctor = DoctorPage['items'][number];

export const PAGE_SIZE = 10;

export async function getDoctors(query: {
  specialty: string;
  city: string;
  page: number;
}): Promise<DoctorPage> {
  const api = await getServerApi();
  const { data } = await api.GET('/api/v1/doctors', {
    params: {
      query: {
        page: query.page,
        pageSize: PAGE_SIZE,
        // The API rejects empty strings.
        specialty: query.specialty || undefined,
        city: query.city || undefined,
      },
    },
  });
  if (!data) throw new Error('Doctor search failed');
  return data;
}

export async function getDoctor(id: string): Promise<Doctor | null> {
  const api = await getServerApi();
  const { data, response } = await api.GET('/api/v1/doctors/{id}', {
    params: { path: { id } },
  });
  if (response.status === 404 || response.status === 400) return null;
  if (!data) throw new Error('Doctor could not be loaded');
  return data;
}
