import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="p-10 text-center">
      <h1 className="font-display text-3xl font-bold">Page introuvable</h1>
      <Link href="/" className="text-brand mt-4 inline-block underline">
        Retour à l’accueil
      </Link>
    </main>
  );
}
