import { Suspense } from 'react';
import { SessionRestore } from '@/features/auth/components/session-restore';

export default function SessionPage() {
  return (
    <main className="p-8">
      <Suspense>
        <SessionRestore />
      </Suspense>
    </main>
  );
}
