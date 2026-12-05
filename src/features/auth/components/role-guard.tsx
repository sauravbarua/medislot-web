'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { type ReactNode, useEffect } from 'react';
import { ApiError } from '@/lib/api/api-error';
import { errorMessage } from '@/lib/error-messages-fr';
import type { Role } from '../api/auth-api';
import { HOME_PATH } from '../api/home-path';
import { useCurrentUser } from '../hooks/use-current-user';

export function RoleGuard({ role, children }: { role: Role; children: ReactNode }) {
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

  if (user.role !== role) {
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
