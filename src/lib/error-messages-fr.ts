import { ApiError } from './api/api-error';

const MESSAGES: Record<string, string> = {
  VALIDATION_ERROR: 'Vérifiez les informations saisies.',
  DOCTOR_INACTIVE: 'Ce médecin n’est plus disponible.',
  NOT_FOUND: 'Élément introuvable.',
  ALREADY_EXISTS: 'Cet élément existe déjà.',
  IN_USE: 'Cet élément est utilisé et ne peut pas être supprimé.',
  RATE_LIMITED: 'Trop de tentatives. Patientez une minute puis réessayez.',
  SERVICE_UNAVAILABLE: 'Service momentanément indisponible.',
  INTERNAL_ERROR: 'Une erreur est survenue. Réessayez.',
  UNAUTHENTICATED: 'Connexion impossible. Veuillez vous reconnecter.',
  INVALID_CREDENTIALS: 'Adresse e-mail ou mot de passe incorrect.',
  TOKEN_EXPIRED: 'Votre session a expiré. Reconnectez-vous.',
  TOKEN_ROTATED: 'Votre session a changé. Réessayez.',
  OTP_INVALID: 'Code incorrect.',
  OTP_EXPIRED: 'Ce code a expiré. Demandez-en un nouveau.',
  GOOGLE_NOT_ALLOWED: 'La connexion Google est réservée aux patients.',
  OAUTH_STATE_INVALID: 'La connexion Google a expiré. Recommencez.',
  FORBIDDEN: 'Vous n’avez pas accès à cette page.',
  EMAIL_NOT_VERIFIED: 'Votre adresse e-mail n’est pas encore vérifiée.',
  ACCOUNT_DISABLED: 'Ce compte est désactivé.',
  SLOT_TAKEN: 'Ce créneau vient d’être réservé.',
  SLOT_NOT_AVAILABLE: 'Ce créneau n’est plus disponible.',
  OUTSIDE_BOOKING_HORIZON: 'Cette date n’est pas encore ouverte à la réservation.',
  PATIENT_ALREADY_BOOKED_AT_THIS_TIME: 'Vous avez déjà un rendez-vous à cette heure.',
  TOO_MANY_ACTIVE_APPOINTMENTS: 'Vous avez atteint le nombre maximal de rendez-vous.',
  CANCELLATION_TOO_LATE: 'Il est trop tard pour annuler ce rendez-vous.',
  ALREADY_CANCELLED: 'Ce rendez-vous est déjà annulé.',
};

export function errorMessage(error: unknown): string {
  const code = error instanceof ApiError ? error.code : 'INTERNAL_ERROR';
  return MESSAGES[code] ?? MESSAGES.INTERNAL_ERROR;
}
