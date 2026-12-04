import Link from 'next/link';

export function Logo() {
  return (
    <Link
      href="/"
      className="font-display flex items-center gap-2.5 text-2xl font-bold text-white"
    >
      <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
        <rect width="30" height="30" rx="9" fill="#fff" />
        <path
          d="M15 7v16M7 15h16"
          stroke="#107ACA"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
      MediSlot
    </Link>
  );
}
