'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { type ReactNode, useEffect } from 'react';
import { HOME_PATH } from '@/features/auth/api/home-path';
import { useCurrentUser } from '@/features/auth/hooks/use-current-user';
import { ApiError } from '@/lib/api/api-error';
import { errorMessage } from '@/lib/error-messages-fr';

export function PatientGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: user, error } = useCurrentUser();
  const signedOut = error instanceof ApiError && error.status === 401;

  useEffect(() => {
    if (signedOut) router.replace(`/login?next=${encodeURIComponent(pathname)}`);
  }, [signedOut, pathname, router]);

  if (!user || signedOut) {
    return (
      <p role="status" className="p-8">
        {error && !signedOut ? errorMessage(error) : 'Chargement…'}
      </p>
    );
  }

  if (user.role !== 'PATIENT') {
    return (
      <p className="p-8">
        Vous n’avez pas accès à cette page.{' '}
        <Link href={HOME_PATH[user.role]} className="text-brand underline">
          Aller à mon espace
        </Link>
      </p>
    );
  }

  return children;
}
