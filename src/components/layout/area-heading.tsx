export function AreaHeading({
  title,
  lead,
  area = 'Espace médecin',
}: {
  title: string;
  lead: string;
  area?: string;
}) {
  return (
    <div>
      <p className="bg-tint inline-block rounded-full px-3 py-1 text-sm font-semibold">
        {area}
      </p>
      <h1 className="font-display mt-3 text-3xl font-bold">{title}</h1>
      <p className="text-ink-muted mt-2">{lead}</p>
    </div>
  );
}
