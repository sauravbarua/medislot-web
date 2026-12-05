import { useMutation, useQueryClient } from '@tanstack/react-query';
import { appointmentsApi } from '../api/appointments-api';

export function useCancelAppointment(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => appointmentsApi.cancel(id),
    // Refresh even after an error: the appointment may have changed.
    onSettled: () => queryClient.invalidateQueries({ queryKey: ['appointments'] }),
  });
}
