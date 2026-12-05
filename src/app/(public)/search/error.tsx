'use client';

import { PageBand } from '@/components/layout/page-band';
import { Button } from '@/components/ui/button';

export default function SearchError({ retry }: { retry: () => void }) {
  return (
    <main>
      <PageBand>
        <h1 className="font-display text-4xl font-bold">Résultats de recherche</h1>
      </PageBand>
      <div role="alert" className="mx-auto mt-10 max-w-2xl rounded-[14px] bg-red-50 p-6">
        <h2 className="font-display text-xl font-bold">
          Impossible d’afficher les résultats
        </h2>
        <p className="my-3">Un problème est survenu de notre côté.</p>
        <Button onClick={() => retry()}>Réessayer</Button>
      </div>
    </main>
  );
}
