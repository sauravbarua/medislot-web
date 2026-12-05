import { Icon, type IconName } from '@/components/shared/icon';

const STEPS: { icon: IconName; title: string; text: string }[] = [
  {
    icon: 'search',
    title: 'Cherchez',
    text: 'Par spécialité et par ville, puis consultez le profil du médecin.',
  },
  {
    icon: 'calendar',
    title: 'Choisissez un créneau',
    text: 'Les horaires libres s’affichent. La réservation est confirmée immédiatement.',
  },
  {
    icon: 'mail',
    title: 'Recevez la confirmation',
    text: 'Un e-mail de confirmation, puis un rappel la veille du rendez-vous.',
  },
];

export function HowItWorksSection() {
  return (
    <section className="mx-auto max-w-[1100px] px-6 pt-16 text-center">
      <h2 className="font-display text-3xl font-bold">Comment ça marche</h2>
      <ol className="mt-10 grid gap-8 md:grid-cols-3">
        {STEPS.map((step, index) => (
          <li key={step.title} className="flex flex-col items-center gap-3">
            <span className="bg-tint flex size-24 items-center justify-center rounded-[45%_55%_50%_50%]">
              <Icon name={step.icon} size={44} />
            </span>
            <h3 className="font-display text-lg font-bold">
              {index + 1}. {step.title}
            </h3>
            <p className="text-ink-muted max-w-xs leading-relaxed">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
