'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ApiError } from '@/lib/api/api-error';
import { errorMessage } from '@/lib/error-messages-fr';
import { authApi, type Role } from '../api/auth-api';
import { HOME_PATH } from '../api/home-path';
import { useCurrentUser } from '../hooks/use-current-user';

export function AreaPlaceholder({ role, title }: { role: Role; title: string }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data: user, error } = useCurrentUser();
  const logout = useMutation({
    mutationFn: authApi.logout,
    onSuccess: () => {
      queryClient.clear();
      router.replace('/');
    },
  });
  const signedOut = error instanceof ApiError && error.status === 401;

  useEffect(() => {
    if (signedOut) {
      router.replace(`/login?next=${encodeURIComponent(HOME_PATH[role])}`);
    }
  }, [signedOut, role, router]);

  if (!user) {
    return (
      <main className="p-8" role="status">
        {error && !signedOut ? errorMessage(error) : 'Chargement…'}
      </main>
    );
  }

  if (user.role !== role) {
    return (
      <main className="p-8">
        <p>Vous n’avez pas accès à cette page.</p>
        <Link href={HOME_PATH[user.role]} className="text-brand underline">
          Aller à mon espace
        </Link>
      </main>
    );
  }

  return (
    <main className="flex flex-col items-start gap-4 p-8">
      <h1 className="font-display text-3xl font-bold">{title}</h1>
      <p>Bonjour {user.firstName}. Cet espace arrive bientôt.</p>
      <Button variant="outline" onClick={() => logout.mutate()}>
        Se déconnecter
      </Button>
    </main>
  );
}
