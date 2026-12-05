import Link from 'next/link';
import { Avatar } from '@/components/shared/avatar';
import type { Doctor } from '../api/get-doctors';

export function DoctorCard({ doctor }: { doctor: Doctor }) {
  const href = `/doctors/${doctor.id}`;
  const { clinic } = doctor;

  return (
    <li className="border-line flex flex-wrap items-center justify-between gap-5 rounded-[14px] border p-5">
      <div className="flex min-w-0 flex-1 basis-80 items-start gap-4">
        <Avatar {...doctor} />
        <div>
          <h3 className="font-display text-xl font-bold">
            <Link href={href} className="hover:underline">
              Dr {doctor.firstName} {doctor.lastName}
            </Link>
          </h3>
          <p className="text-brand font-semibold">{doctor.specialty.name}</p>
          <p className="text-ink-muted mt-1">
            {clinic.name} · {clinic.address}, {clinic.postalCode} {clinic.city}
          </p>
        </div>
      </div>
      <Link
        href={href}
        className="border-brand text-brand hover:bg-tint flex min-h-12 items-center rounded-[10px] border-[1.5px] px-5 font-semibold"
      >
        Voir le profil et les créneaux
      </Link>
    </li>
  );
}
