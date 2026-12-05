'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAssistant } from '../hooks/use-assistant';
import {
  MAX_MESSAGE_CHARS,
  messageSchema,
  type MessageValues,
} from '../schemas/message.schema';
import { AssistantAnswer } from './assistant-answer';

export const OPEN_ASSISTANT_EVENT = 'assistant:open';

export function AssistantWidget() {
  const [open, setOpen] = useState(false);
  const { exchanges, isPending, send } = useAssistant();
  const { register, handleSubmit, reset, setFocus } = useForm<MessageValues>({
    resolver: zodResolver(messageSchema),
    defaultValues: { message: '' },
  });

  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener(OPEN_ASSISTANT_EVENT, show);
    return () => window.removeEventListener(OPEN_ASSISTANT_EVENT, show);
  }, []);

  useEffect(() => {
    if (open) setFocus('message');
  }, [open, setFocus]);

  const submit = handleSubmit(({ message }) => {
    if (isPending) return;
    send(message);
    reset();
  });

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="bg-navy hover:bg-navy-hover fixed right-4 bottom-4 z-50 min-h-14 cursor-pointer rounded-full px-6 font-semibold text-white shadow-xl"
      >
        Assistant
      </button>
    );
  }

  return (
    <div
      role="dialog"
      aria-label="Assistant de recherche"
      onKeyDown={(event) => {
        if (event.key === 'Escape') setOpen(false);
      }}
      className="border-line text-navy fixed inset-x-3 bottom-3 z-50 flex max-h-[80dvh] flex-col rounded-2xl border bg-white shadow-2xl sm:left-auto sm:w-96"
    >
      <div className="border-line flex items-center justify-between border-b p-4">
        <h2 className="font-display text-lg font-bold">Dites-le avec vos mots</h2>
        <Button variant="outline" onClick={() => setOpen(false)}>
          Fermer
        </Button>
      </div>

      <div
        role="log"
        aria-live="polite"
        className="flex flex-col gap-3 overflow-y-auto p-4"
      >
        <p className="text-ink-muted">Par exemple : « un dermatologue à Paris ».</p>
        {exchanges.map((exchange) => (
          <div key={exchange.id} className="flex flex-col gap-2">
            <p className="bg-navy self-end rounded-xl px-3 py-2 text-white">
              {exchange.question}
            </p>
            {exchange.answer && (
              <AssistantAnswer
                answer={exchange.answer}
                disabled={isPending}
                onSuggestion={send}
                onNavigate={() => setOpen(false)}
              />
            )}
            {exchange.error && (
              <p role="alert" className="rounded-xl bg-red-50 p-3">
                {exchange.error}
              </p>
            )}
          </div>
        ))}
        {isPending && <p>Recherche en cours…</p>}
      </div>

      <form onSubmit={submit} className="border-line border-t p-4">
        <div className="flex gap-2">
          <Input
            {...register('message')}
            aria-label="Votre recherche"
            placeholder="Spécialité et ville"
            maxLength={MAX_MESSAGE_CHARS}
            autoComplete="off"
            className="h-11"
          />
          <Button type="submit" disabled={isPending} className="h-11">
            Envoyer
          </Button>
        </div>
        <p className="text-ink-muted mt-2 text-xs">
          Aucun avis médical. Vos messages peuvent être traités par Google.
        </p>
      </form>
    </div>
  );
}
