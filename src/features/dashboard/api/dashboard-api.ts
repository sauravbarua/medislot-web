import { browserApi } from '@/lib/api/browser-client';
import { unwrap } from '@/lib/api/unwrap';

export const dashboardApi = {
  doctor: () => unwrap(browserApi.GET('/api/v1/doctor/dashboard')),
  admin: () => unwrap(browserApi.GET('/api/v1/admin/stats')),
};
