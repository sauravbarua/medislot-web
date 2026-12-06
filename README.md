# Medislot : application web

**Français** | [English](README.en.md)

[![CI](https://github.com/sauravbarua/medislot-web/actions/workflows/ci.yml/badge.svg)](https://github.com/sauravbarua/medislot-web/actions/workflows/ci.yml)

Medislot est une plateforme de prise de rendez-vous médicaux en français. Ce dépôt contient l'application web ; l'API se trouve dans [medislot-api](https://github.com/sauravbarua/medislot-api). Projet de portfolio : les cabinets et médecins de démonstration sont fictifs. Rien n'est encore déployé.

**Technologies :** TypeScript, Next.js (App Router), React, Tailwind CSS, shadcn/ui, TanStack Query, React Hook Form, Zod, openapi-fetch, Recharts, Vitest, Testing Library, Playwright, Docker, GitHub Actions.

## Fonctionnalités

| Rôle     | Possibilités                                                           |
| -------- | ---------------------------------------------------------------------- |
| Visiteur | Rechercher un soignant, voir les créneaux libres, utiliser l'assistant |
| Patient  | Réserver, annuler, gérer son profil                                    |
| Médecin  | Tableau de bord, rendez-vous, horaires, congés, profil public          |
| Admin    | Statistiques, spécialités, cliniques, comptes médecins                 |

L'interface est en français, avec un mode sombre.

## Points techniques

- **Aucun jeton dans le stockage du navigateur :** la session repose sur des cookies `httpOnly`.
- **Même origine :** Next.js réécrit `/api/v1` vers l'API.
- **Un seul rafraîchissement de session à la fois** côté client.
- **Client typé :** les types sont générés depuis le document OpenAPI de l'API.
- **Heure de Paris** pour tous les horaires affichés.
- **L'API reste l'autorité :** les contrôles de rôle de l'interface ne servent qu'au confort.

## Démarrage

Prérequis : Node.js 26.13.1, pnpm 12.25.1, Docker Desktop et l'API démarrée (voir son README).

```bash
pnpm install
cp .env.example .env
pnpm dev
```

L'application est disponible sur http://localhost:3000.

Si l'API a été initialisée avec `DEMO_PASSWORD`, les comptes `demo.patient1@example.com` et `demo.doctor01@example.com` utilisent ce mot de passe.

## Variables d'environnement

| Variable              | Rôle                                                       |
| --------------------- | ---------------------------------------------------------- |
| `API_INTERNAL_URL`    | Adresse de l'API, lue aussi à la construction              |
| `NEXT_PUBLIC_APP_URL` | Adresse publique de l'application                          |
| `ASSISTANT_ENABLED`   | Affiche l'assistant (doit aussi être activé dans l'API)    |
| `E2E_DEMO_PASSWORD`   | Test Playwright uniquement : mot de passe de démonstration |

## Scripts

| Script         | Rôle                                           |
| -------------- | ---------------------------------------------- |
| `dev`          | Serveur de développement                       |
| `build`        | Construction de production                     |
| `start`        | Démarre la construction                        |
| `lint`         | ESLint                                         |
| `typecheck`    | Génération des types de routes puis TypeScript |
| `test`         | Tests unitaires et de composants               |
| `test:e2e`     | Parcours de réservation dans un navigateur     |
| `e2e:install`  | Installe Chromium pour Playwright              |
| `gen:api`      | Régénère les types depuis l'API locale         |
| `docker:build` | Construit l'image `medislot-web:local`         |
| `prepare`      | Installe les hooks Git                         |

## Tests

```bash
pnpm test
pnpm e2e:install
pnpm test:e2e    # l'API doit tourner avec les données de démonstration
```

Le test de navigateur couvre : recherche, réservation, confirmation, « mon espace » et annulation. La CI le lance avec une vraie API, PostgreSQL et Redis.

## Docker

```bash
pnpm docker:build
```

## Structure

```
src/
  app/          routes (public, auth, patient, doctor, admin)
  features/     un dossier par domaine
  components/   interface partagée
  lib/          client d'API et configuration
e2e/            test Playwright
```

## Limites connues

- Pas de paiement, de vidéo, de SMS ni de report de rendez-vous.
- Le changement d'e-mail et la suppression de compte ne sont pas proposés.
- La spécialité et la clinique d'un médecin ne sont pas modifiables.
- Le rendu serveur appelle l'API depuis une seule adresse IP, qui partage sa limite de requêtes. À traiter avant le déploiement.

## Image Docker

Sur la branche `main`, la CI publie l'image sur `ghcr.io/sauravbarua/medislot-web` (étiquettes `sha-<commit>` et `latest`), une fois les tests passés.

Les adresses `API_INTERNAL_URL` et `NEXT_PUBLIC_APP_URL` sont fixées à la construction de l'image : l'image publiée vise `http://api:4000` (réseau Docker) et `https://medislot.duckdns.org`. Pour un autre domaine, il faut reconstruire l'image. Le déploiement est décrit dans le dépôt `medislot-deploy`.

## Dépannage

- **Pages sans données :** vérifiez que l'API répond et la valeur de `API_INTERNAL_URL`.
- **Types incorrects après une évolution de l'API :** `pnpm gen:api`.
- **Heures en AM/PM ou dates inversées :** les champs natifs suivent la langue du navigateur.
