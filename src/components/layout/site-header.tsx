import Link from 'next/link';
import { ThemeSwitch } from '@/components/shared/theme-switch';
import { Logo } from './logo';

export function SiteHeader() {
  return (
    <header className="relative z-10 flex flex-wrap items-center justify-between gap-3 px-6 py-5">
      <Logo />
      <nav aria-label="Compte" className="flex flex-wrap gap-3">
        <Link
          href="/#soignants"
          className="text-brand hover:bg-tint flex min-h-12 items-center rounded-[10px] bg-white px-5 font-semibold"
        >
          Vous êtes soignant ?
        </Link>
        <Link
          href="/login"
          className="flex min-h-12 items-center rounded-[10px] px-5 font-semibold hover:underline"
        >
          Se connecter
        </Link>
        <Link
          href="/sign-up"
          className="flex min-h-12 items-center rounded-[10px] border-[1.5px] border-white px-4 font-semibold hover:bg-white/15"
        >
          Créer un compte
        </Link>
        <ThemeSwitch />
      </nav>
    </header>
  );
}
