'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function SideNav({
  label,
  links,
}: {
  label: string;
  links: readonly (readonly [href: string, text: string])[];
}) {
  const pathname = usePathname();

  return (
    <nav aria-label={label}>
      <ul className="border-line flex flex-wrap gap-1 rounded-xl border p-3 lg:flex-col">
        {links.map(([href, text]) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={pathname === href ? 'page' : undefined}
              className={`flex min-h-11 items-center rounded-lg px-3 font-semibold ${
                pathname === href ? 'bg-tint text-brand' : 'hover:bg-tint'
              }`}
            >
              {text}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
