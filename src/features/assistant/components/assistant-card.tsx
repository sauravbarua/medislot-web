'use client';

import { Button } from '@/components/ui/button';
import { OPEN_ASSISTANT_EVENT } from './assistant-widget';

export function AssistantCard() {
  return (
    <section className="mx-auto mt-10 max-w-[1100px] px-6">
      <div className="bg-tint rounded-[14px] p-6">
        <h2 className="font-display text-2xl font-bold">Dites-le avec vos mots</h2>
        <p className="mt-2">
          L’assistant vous aide à trouver un médecin. Il ne donne aucun avis médical. Vos
          messages peuvent être traités par Google.
        </p>
        <p className="text-ink-muted mt-2">« un dermatologue à Paris »</p>
        <Button
          className="mt-4 h-11"
          onClick={() => window.dispatchEvent(new Event(OPEN_ASSISTANT_EVENT))}
        >
          Essayer l’assistant
        </Button>
      </div>
    </section>
  );
}
