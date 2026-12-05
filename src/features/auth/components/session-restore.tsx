'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect } from 'react';
import { refreshSession } from '@/lib/api/refresh-session';
import { safeNextPath } from '../api/safe-next-path';

export function SessionRestore() {
  const router = useRouter();
  const next = safeNextPath(useSearchParams().get('next')) ?? '/';

  useEffect(() => {
    void refreshSession().then((ok) =>
      router.replace(ok ? next : `/login?next=${encodeURIComponent(next)}`),
    );
  }, [next, router]);

  return <p role="status">Vérification de votre session…</p>;
}
