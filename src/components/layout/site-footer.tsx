import Link from 'next/link';
import { Logo } from './logo';

const COLUMNS = [
  {
    title: 'Patients',
    links: [
      { label: 'Trouver un soignant', href: '/search' },
      { label: 'Spécialités', href: '/#specialites' },
      { label: 'Cabinets', href: '/clinics' },
      { label: 'Se connecter', href: '/login' },
    ],
  },
  { title: 'Soignants', links: [{ label: 'Se connecter', href: '/login' }] },
  {
    title: 'Projet',
    links: [{ label: 'GitHub', href: 'https://github.com/sauravbarua/medislot-api' }],
  },
];

export function SiteFooter() {
  return (
    <footer className="bg-navy mt-18 rounded-t-[40px] px-6 pt-12 pb-7 text-white md:px-10">
      <div className="mx-auto max-w-[1100px]">
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo />
            <p className="text-footer-link mt-3 leading-relaxed">
              Réservez et gérez vos rendez-vous médicaux.
            </p>
          </div>
          {COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <p className="text-sm font-semibold">{column.title}</p>
              <ul>
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-footer-link flex min-h-9 items-center hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="text-footer-link mt-7 border-t border-white/15 pt-5 text-sm leading-7">
          <p>Site de démonstration : médecins et cabinets fictifs.</p>
          <p>
            En cas d’urgence, appelez le <strong>15</strong> ou le <strong>112</strong>.
          </p>
        </div>
      </div>
    </footer>
  );
}
