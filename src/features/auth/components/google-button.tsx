'use client';

import { useMutation } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { errorMessage } from '@/lib/error-messages-fr';
import { authApi } from '../api/auth-api';
import { FormAlert } from './form-alert';

export function GoogleButton({
  confirmsAdult = false,
  disabled = false,
}: {
  confirmsAdult?: boolean;
  disabled?: boolean;
}) {
  const start = useMutation({
    mutationFn: () => authApi.googleStart(confirmsAdult),
    onSuccess: ({ url }) => window.location.assign(url),
  });

  return (
    <div className="flex flex-col gap-2">
      <Button
        type="button"
        variant="outline"
        className="h-12 w-full text-base"
        disabled={disabled || start.isPending}
        onClick={() => start.mutate()}
      >
        Continuer avec Google
      </Button>
      <FormAlert message={start.error ? errorMessage(start.error) : undefined} />
    </div>
  );
}
