import Image from 'next/image';
import { Icon } from '@/components/shared/icon';

export function SpecialtyIcon({ imageUrl }: { imageUrl: string | null }) {
  return (
    <span className="bg-tint flex size-11 shrink-0 items-center justify-center rounded-[10px]">
      {imageUrl ? (
        <Image
          src={imageUrl}
          alt=""
          width={28}
          height={28}
          className="size-7 object-contain"
        />
      ) : (
        <Icon name="plus" />
      )}
    </span>
  );
}
