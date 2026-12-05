import type { ReactNode } from 'react';
import { SiteHeader } from '@/components/layout/site-header';

export function AuthShell({
  title,
  lead,
  aside,
  children,
}: {
  title: string;
  lead: string;
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <main>
      <div className="bg-brand rounded-b-[40px] pb-28 text-white">
        <SiteHeader />
        <div className="mx-auto max-w-[1100px] px-6 pt-4">
          <h1 className="font-display text-4xl font-bold">{title}</h1>
          <p className="mt-3 max-w-xl text-lg">{lead}</p>
        </div>
      </div>
      <div
        className={`relative mx-auto -mt-16 grid items-start gap-10 px-6 ${
          aside ? 'max-w-[1100px] lg:grid-cols-2 lg:gap-16' : 'max-w-2xl'
        }`}
      >
        <div
          className={`border-line rounded-[14px] border bg-white p-6 shadow-xl sm:p-8 ${
            aside ? 'lg:order-2' : ''
          }`}
        >
          {children}
        </div>
        {aside && <aside className="lg:order-1 lg:pt-20">{aside}</aside>}
      </div>
    </main>
  );
}
