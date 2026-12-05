import Image from 'next/image';

export function Avatar({
  firstName,
  lastName,
  imageUrl,
  size = 64,
}: {
  firstName: string;
  lastName: string;
  imageUrl: string | null;
  size?: number;
}) {
  if (imageUrl) {
    return (
      <Image
        src={imageUrl}
        alt=""
        width={size}
        height={size}
        className="shrink-0 rounded-full object-cover"
        style={{ width: size, height: size }}
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className="bg-tint text-brand font-display flex shrink-0 items-center justify-center rounded-full text-xl font-bold"
      style={{ width: size, height: size }}
    >
      {firstName.charAt(0)}
      {lastName.charAt(0)}
    </span>
  );
}
