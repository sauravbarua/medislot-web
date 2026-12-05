import { browserApi } from '@/lib/api/browser-client';
import { unwrap } from '@/lib/api/unwrap';

export const updateDoctorProfile = (body: {
  bio: string | null;
  yearsOfExperience: number;
  languages: string[];
}) => unwrap(browserApi.PATCH('/api/v1/doctor/profile', { body }));
