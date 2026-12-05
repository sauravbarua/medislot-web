import { ThemeSwitch } from '@/components/shared/theme-switch';
import { AccountNav } from './account-nav';
import { Logo } from './logo';

export function SiteHeader() {
  return (
    <header className="relative z-10 flex flex-wrap items-center justify-between gap-3 px-6 py-5">
      <Logo />
      <nav aria-label="Compte" className="flex flex-wrap items-center gap-3">
        <AccountNav />
        <ThemeSwitch />
      </nav>
    </header>
  );
}
