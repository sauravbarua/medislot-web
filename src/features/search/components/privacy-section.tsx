import { Icon } from '@/components/shared/icon';

export function PrivacySection() {
  return (
    <section className="mx-auto max-w-[1100px] px-6 pt-16">
      <div className="border-line flex flex-wrap items-center gap-6 rounded-[14px] border p-8">
        <Icon name="lock" size={56} />
        <div className="flex-1 basis-80">
          <h2 className="font-display text-3xl font-bold">Votre santé. Vos données.</h2>
          <p className="text-ink-muted mt-3 leading-relaxed">
            Vos coordonnées ne sont pas affichées sur les pages publiques. Votre médecin
            voit votre nom, votre téléphone et la note que vous ajoutez au rendez-vous.
          </p>
        </div>
      </div>
    </section>
  );
}
