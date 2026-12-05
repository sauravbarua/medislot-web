'use client';

import { useState } from 'react';

const TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'];
const MAX_BYTES = 2 * 1024 * 1024;

export function ImageField({ onSelect }: { onSelect: (file?: File) => void }) {
  const [error, setError] = useState('');

  return (
    <label className="flex flex-col gap-1 font-semibold">
      Image (facultative, 2 Mo maximum)
      <input
        type="file"
        accept={TYPES.join(',')}
        className="border-line min-h-11 rounded-lg border p-2 font-normal"
        onChange={(event) => {
          const file = event.target.files?.[0];
          const valid = !file || (TYPES.includes(file.type) && file.size <= MAX_BYTES);
          setError(valid ? '' : 'Choisissez un JPEG, PNG, WebP ou AVIF de 2 Mo maximum.');
          if (!valid) event.target.value = '';
          onSelect(valid ? file : undefined);
        }}
      />
      {error && (
        <span role="alert" className="text-sm text-red-700">
          {error}
        </span>
      )}
    </label>
  );
}
