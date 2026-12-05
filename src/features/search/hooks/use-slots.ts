import { useQuery } from '@tanstack/react-query';
import { browserApi } from '@/lib/api/browser-client';

export function useSlots(doctorId: string, from: string, to: string) {
  return useQuery({
    queryKey: ['slots', doctorId, from, to],
    queryFn: async () => {
      const { data } = await browserApi.GET('/api/v1/doctors/{id}/slots', {
        params: { path: { id: doctorId }, query: { from, to } },
      });
      if (!data) throw new Error('Slots could not be loaded');
      return data;
    },
  });
}
