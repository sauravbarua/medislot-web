'use client';

import { useMutation } from '@tanstack/react-query';
import Link from 'next/link';
import { Avatar } from '@/components/shared/avatar';
import { authApi } from '@/features/auth/api/auth-api';
import { HOME_PATH } from '@/features/auth/api/home-path';
import { useCurrentUser } from '@/features/auth/hooks/use-current-user';

const LINK = 'flex min-h-12 items-center font-semibold rounded-lg px-3 hover:bg-white/15';
const WHITE = `${LINK} text-brand hover:bg-tint bg-white`;
const OUTLINE = `${LINK} cursor-pointer border-[1.5px] border-white hover:bg-white/15`;

export function AccountNav() {
  const { data: user, isPending, isError } = useCurrentUser();
  const logout = useMutation({
    mutationFn: authApi.logout,
    // A full load clears every cached private value.
    onSuccess: () => window.location.assign('/'),
  });

  if (isPending) return <span className="min-h-12 w-40" aria-hidden="true" />;

  if (!user || isError) {
    return (
      <>
        <Link href="/#soignants" className={WHITE}>
          Vous êtes soignant ?
        </Link>
        <Link href="/login" className={`${LINK}`}>
          Se connecter
        </Link>
        <Link href="/sign-up" className={OUTLINE}>
          Créer un compte
        </Link>
      </>
    );
  }

  const patient = user.role === 'PATIENT';

  return (
    <>
      {patient && (
        <Link href="/search" className={WHITE}>
          Trouver un soignant
        </Link>
      )}
      <Link href={HOME_PATH[user.role]} className={`${LINK}`}>
        Mon espace
      </Link>
      <Link href={`${HOME_PATH[user.role]}/profile`} className={`${LINK} gap-2`}>
        <Avatar {...user} size={32} />
        {user.role === 'DOCTOR' && 'Dr '}
        {user.firstName} {user.lastName}
      </Link>
      <button type="button" onClick={() => logout.mutate()} className={OUTLINE}>
        Se déconnecter
      </button>
    </>
  );
}
