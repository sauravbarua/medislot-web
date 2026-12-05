import { Button } from '@/components/ui/button';

export function Pager({
  page,
  pageSize,
  total,
  onChange,
}: {
  page: number;
  pageSize: number;
  total: number;
  onChange: (page: number) => void;
}) {
  if (total <= pageSize && page === 1) return null;

  return (
    <div className="mt-4 flex justify-between">
      <Button variant="outline" disabled={page === 1} onClick={() => onChange(page - 1)}>
        Précédent
      </Button>
      <Button
        variant="outline"
        disabled={page * pageSize >= total}
        onClick={() => onChange(page + 1)}
      >
        Suivant
      </Button>
    </div>
  );
}
