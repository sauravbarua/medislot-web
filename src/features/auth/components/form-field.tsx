import type { ComponentProps } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type Props = ComponentProps<typeof Input> & {
  label: string;
  name: string;
  error?: string;
  hint?: string;
};

export function FormField({ label, error, hint, ...input }: Props) {
  const noteId = `${input.name}-note`;
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={input.name}>{label}</Label>
      <Input
        id={input.name}
        className="h-12 text-base"
        aria-invalid={Boolean(error)}
        aria-describedby={error || hint ? noteId : undefined}
        {...input}
      />
      {(error || hint) && (
        <p id={noteId} className={`text-sm ${error ? 'text-red-700' : 'text-ink-muted'}`}>
          {error ?? hint}
        </p>
      )}
    </div>
  );
}
