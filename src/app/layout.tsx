import type { Metadata } from 'next';
import { Bricolage_Grotesque, Figtree, Geist } from 'next/font/google';
import type { ReactNode } from 'react';
import { QueryProvider } from '@/components/shared/query-provider';
import { env } from '@/lib/env';
import './globals.css';
import './dark.css';
import { ThemeScript } from '@/components/shared/theme-script';
import { cn } from '@/lib/utils';

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
});

const figtree = Figtree({ subsets: ['latin'], variable: '--font-figtree' });

export const metadata: Metadata = {
  metadataBase: new URL(env.NEXT_PUBLIC_APP_URL),
  title: { default: 'Medislot', template: '%s | Medislot' },
  description: 'Réservez et gérez vos rendez-vous médicaux.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="fr"
      className={cn(bricolage.variable, figtree.variable, 'font-sans', geist.variable)}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
      </head>
      <body>
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
