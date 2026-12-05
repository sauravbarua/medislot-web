import type { ReactNode } from 'react';
import { SiteHeader } from './site-header';

export function PageBand({ children }: { children: ReactNode }) {
  return (
    <div className="bg-brand rounded-b-[40px] pb-14 text-white">
      <SiteHeader />
      <div className="mx-auto max-w-[1100px] px-6 pt-4">{children}</div>
    </div>
  );
}
