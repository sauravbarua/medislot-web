export function FormAlert({
  message,
  tone = 'error',
}: {
  message?: string;
  tone?: 'error' | 'info';
}) {
  if (!message) return null;
  return (
    <p
      role={tone === 'error' ? 'alert' : 'status'}
      className={`rounded-lg p-3 text-sm ${
        tone === 'error' ? 'bg-red-50 text-red-800' : 'bg-tint text-navy'
      }`}
    >
      {message}
    </p>
  );
}
