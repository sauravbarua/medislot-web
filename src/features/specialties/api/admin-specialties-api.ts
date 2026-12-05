import { browserApi } from '@/lib/api/browser-client';
import type { paths } from '@/lib/api/schema';
import { unwrap } from '@/lib/api/unwrap';
import { toSlug } from '../schemas/specialty-slug';
import { synonymList, type SpecialtyValues } from '../schemas/specialty.schema';

export type Specialty =
  paths['/api/v1/specialties']['get']['responses'][200]['content']['application/json'][number];

function multipart(values: SpecialtyValues, slug: string, image?: File) {
  const data = JSON.stringify({
    ...values,
    slug,
    synonyms: synonymList(values.synonyms),
  });
  const form = new FormData();
  form.append('data', data);
  if (image) form.append('image', image);
  return { body: { data }, bodySerializer: () => form };
}

export const adminSpecialtiesApi = {
  list: () => unwrap(browserApi.GET('/api/v1/specialties')),
  save: ({
    current,
    values,
    image,
  }: {
    current?: Specialty;
    values: SpecialtyValues;
    image?: File;
  }) =>
    current
      ? unwrap(
          browserApi.PUT('/api/v1/admin/specialties/{id}', {
            params: { path: { id: current.id } },
            ...multipart(values, current.slug, image),
          }),
        )
      : unwrap(
          browserApi.POST(
            '/api/v1/admin/specialties',
            multipart(values, toSlug(values.name), image),
          ),
        ),
  remove: (id: string) =>
    unwrap(
      browserApi.DELETE('/api/v1/admin/specialties/{id}', {
        params: { path: { id } },
      }),
    ),
};
