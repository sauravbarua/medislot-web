import type { Profile } from '@/features/auth/api/auth-api';
import { browserApi } from '@/lib/api/browser-client';
import { unwrap } from '@/lib/api/unwrap';

export interface ProfileChanges {
  firstName: string;
  lastName: string;
  phone: string | null;
  city: string | null;
}

export function updateProfile(changes: ProfileChanges, image?: File): Promise<Profile> {
  const data = JSON.stringify(changes);
  return unwrap(
    browserApi.PATCH('/api/v1/me', {
      body: { data },
      bodySerializer: () => {
        const form = new FormData();
        form.append('data', data);
        if (image) form.append('image', image);
        return form;
      },
    }),
  );
}
