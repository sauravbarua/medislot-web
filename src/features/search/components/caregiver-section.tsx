import Link from 'next/link';

export function CaregiverSection() {
  return (
    <section id="soignants" className="mx-auto max-w-[1100px] px-6 pt-16">
      <div className="bg-navy rounded-[14px] p-9 text-white">
        <h2 className="font-display text-3xl font-bold">Vous êtes soignant ?</h2>
        <p className="mt-3 mb-6 max-w-2xl leading-relaxed">
          Gérez vos disponibilités, vos absences et vos rendez-vous. Les comptes soignants
          sont créés par l’administration.
        </p>
        <Link
          href="/login"
          className="bg-brand hover:bg-brand-hover inline-flex min-h-12 items-center rounded-[10px] px-5 font-semibold"
        >
          Se connecter
        </Link>
      </div>
    </section>
  );
}
