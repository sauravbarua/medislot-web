import { PageBand } from '@/components/layout/page-band';

export default function SearchLoading() {
  return (
    <main aria-busy="true">
      <PageBand>
        <h1 className="font-display text-4xl font-bold">Résultats de recherche</h1>
      </PageBand>
      <div className="mx-auto max-w-[1100px] px-6 pt-10">
        <p role="status" className="sr-only">
          Chargement des résultats…
        </p>
        {[1, 2, 3].map((row) => (
          <div
            key={row}
            aria-hidden="true"
            className="bg-tint mb-5 h-32 animate-pulse rounded-[14px] motion-reduce:animate-none"
          />
        ))}
      </div>
    </main>
  );
}
