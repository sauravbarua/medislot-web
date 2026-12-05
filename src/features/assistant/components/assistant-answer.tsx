import Link from 'next/link';
import { answerLink } from '../api/answer-link';
import type { AssistantAnswer as Answer } from '../api/send-message';

export function AssistantAnswer({
  answer,
  disabled,
  onSuggestion,
  onNavigate,
}: {
  answer: Answer;
  disabled: boolean;
  onSuggestion: (text: string) => void;
  onNavigate: () => void;
}) {
  const link = answerLink(answer);
  const emergency = answer.kind === 'EMERGENCY';

  return (
    <div className={`rounded-xl p-3 ${emergency ? 'bg-red-50' : 'bg-tint'}`}>
      <p>{answer.reply}</p>

      {(emergency || answer.kind === 'REFUSAL_SYMPTOM') && (
        <p className="mt-2 flex gap-4 font-bold">
          <a href="tel:15" className="underline">
            Appeler le 15
          </a>
          <a href="tel:112" className="underline">
            Appeler le 112
          </a>
        </p>
      )}

      {answer.suggestions && (
        <ul className="mt-3 flex flex-wrap gap-2">
          {answer.suggestions.map((text) => (
            <li key={text}>
              <button
                type="button"
                disabled={disabled}
                onClick={() => onSuggestion(text)}
                className="border-brand text-brand min-h-11 cursor-pointer rounded-full border bg-white px-4 disabled:opacity-50"
              >
                {text}
              </button>
            </li>
          ))}
        </ul>
      )}

      {answer.doctors.length > 0 && (
        <ul className="mt-3 flex flex-col gap-2">
          {answer.doctors.map((doctor) => (
            <li key={doctor.id}>
              <Link
                href={`/doctors/${doctor.id}`}
                onClick={onNavigate}
                className="border-line hover:border-brand block rounded-lg border bg-white p-3"
              >
                <strong className="block">
                  Dr {doctor.firstName} {doctor.lastName}
                </strong>
                <span className="text-ink-muted text-sm">
                  {doctor.specialty.name} · {doctor.clinic.name}, {doctor.clinic.city}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      {link && (
        <Link
          href={link.href}
          onClick={onNavigate}
          className="text-brand mt-3 inline-block font-semibold underline"
        >
          {link.label}
        </Link>
      )}
    </div>
  );
}
