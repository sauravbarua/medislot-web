import type { Role } from './auth-api';

export const HOME_PATH: Record<Role, string> = {
  PATIENT: '/patient',
  DOCTOR: '/doctor',
  ADMIN: '/admin',
};
