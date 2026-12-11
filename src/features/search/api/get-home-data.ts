import { getServerApi } from '@/lib/api/server-client';
import type { paths } from '@/lib/api/schema';

export type Specialty =
  paths['/api/v1/specialties']['get']['responses'][200]['content']['application/json'][number];

export type Clinic =
  paths['/api/v1/clinics']['get']['responses'][200]['content']['application/json'][number];

async function orEmpty<T>(request: Promise<{ data?: T[] }>): Promise<T[]> {
  try {
    const { data } = await request;
    return data ?? [];
  } catch {
    return [];
  }
}

export async function getHomeData() {
  const api = await getServerApi();
  const [specialties, cities, clinics] = await Promise.all([
    orEmpty<Specialty>(api.GET('/api/v1/specialties')),
    orEmpty<string>(api.GET('/api/v1/cities')),
    orEmpty<Clinic>(api.GET('/api/v1/clinics')),
  ]);

  return { specialties, cities, clinics };
}
