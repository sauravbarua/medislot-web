import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import {
  type AssistantAnswer,
  type AssistantFilters,
  sendMessage,
} from '../api/send-message';

export interface Exchange {
  id: number;
  question: string;
  answer?: AssistantAnswer;
  error?: string;
}

export function useAssistant() {
  const [exchanges, setExchanges] = useState<Exchange[]>([]);
  const [filters, setFilters] = useState<AssistantFilters>({});

  const mutation = useMutation({
    mutationFn: ({ question }: { id: number; question: string }) =>
      sendMessage(question, filters),
    onMutate: ({ id, question }) => setExchanges((list) => [...list, { id, question }]),
    onSuccess: (answer, { id }) => {
      setFilters(answer.filters);
      setExchanges((list) =>
        list.map((item) => (item.id === id ? { ...item, answer } : item)),
      );
    },
    onError: (error, { id }) =>
      setExchanges((list) =>
        list.map((item) => (item.id === id ? { ...item, error: error.message } : item)),
      ),
  });

  return {
    exchanges,
    isPending: mutation.isPending,
    send: (question: string) => mutation.mutate({ id: Date.now(), question }),
  };
}
