import Link from 'next/link';

export function Pagination({
  page,
  pages,
  specialty,
  city,
}: {
  page: number;
  pages: number;
  specialty: string;
  city: string;
}) {
  if (pages <= 1) return null;
  const href = (target: number) =>
    `/search?${new URLSearchParams({ specialty, city, page: String(target) })}`;

  return (
    <nav aria-label="Pagination" className="mt-8 flex items-center justify-center gap-5">
      {page > 1 && (
        <Link href={href(page - 1)} className="text-brand font-semibold">
          ← Précédent
        </Link>
      )}
      <span>
        Page {page} sur {pages}
      </span>
      {page < pages && (
        <Link href={href(page + 1)} className="text-brand font-semibold">
          Suivant →
        </Link>
      )}
    </nav>
  );
}
