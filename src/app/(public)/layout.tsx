import type { ReactNode } from 'react';
import { SiteFooter } from '@/components/layout/site-footer';
import { isAssistantEnabled } from '@/features/assistant/api/is-assistant-enabled';
import { AssistantWidget } from '@/features/assistant/components/assistant-widget';

export default async function PublicLayout({ children }: { children: ReactNode }) {
  const assistantEnabled = await isAssistantEnabled();
  return (
    <>
      {children}
      <SiteFooter />
      {assistantEnabled && <AssistantWidget />}
    </>
  );
}
