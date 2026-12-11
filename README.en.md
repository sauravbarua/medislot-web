# Medislot: web app

[Français](README.md) | **English**

[![CI](https://github.com/sauravbarua/medislot-web/actions/workflows/ci.yml/badge.svg)](https://github.com/sauravbarua/medislot-web/actions/workflows/ci.yml)

Medislot is a French-language doctor appointment platform. This repository holds the web app; the API is in [medislot-api](https://github.com/sauravbarua/medislot-api). Portfolio project: demo clinics and doctors are fictional. Live demo: https://medislot.duckdns.org. Deployment is described in the [medislot-deploy](https://github.com/sauravbarua/medislot-deploy) repository.

**Stack:** TypeScript, Next.js (App Router), React, Tailwind CSS, shadcn/ui, TanStack Query, React Hook Form, Zod, openapi-fetch, Recharts, Vitest, Testing Library, Playwright, Docker, GitHub Actions.

## Features

| Role    | What they can do                                         |
| ------- | -------------------------------------------------------- |
| Visitor | Search for a doctor, see free slots, use the assistant   |
| Patient | Book, cancel, manage their profile                       |
| Doctor  | Dashboard, appointments, hours, time off, public profile |
| Admin   | Statistics, specialties, clinics, doctor accounts        |

The interface is in French and has a dark mode.

## Technical highlights

- **No tokens in browser storage:** the session uses `httpOnly` cookies.
- **Same origin:** Next.js rewrites `/api/v1` to the API.
- **One session refresh at a time** on the client.
- **Typed client:** types are generated from the API's OpenAPI document.
- **Paris time** for every time shown.
- **The API is the authority:** role checks in the UI are for convenience only.

## Getting started

Requirements: Node.js 26.13.1, pnpm 12.25.1, Docker Desktop and a running API (see its README).

```bash
pnpm install
cp .env.example .env
pnpm dev
```

The app runs at http://localhost:3000.

If the API was seeded with `DEMO_PASSWORD`, `demo.patient1@example.com` and `demo.doctor01@example.com` use that password.

## Environment variables

| Variable              | Purpose                                         |
| --------------------- | ----------------------------------------------- |
| `API_INTERNAL_URL`    | API address, also read at build time            |
| `NEXT_PUBLIC_APP_URL` | Public address of the app                       |
| `ASSISTANT_ENABLED`   | Shows the assistant (also enable it in the API) |
| `E2E_DEMO_PASSWORD`   | Playwright test only: the demo account password |

## Scripts

| Script         | Purpose                           |
| -------------- | --------------------------------- |
| `dev`          | Development server                |
| `build`        | Production build                  |
| `start`        | Starts the build                  |
| `lint`         | ESLint                            |
| `typecheck`    | Route type generation, TypeScript |
| `test`         | Unit and component tests          |
| `test:e2e`     | Booking journey in a browser      |
| `e2e:install`  | Installs Chromium for Playwright  |
| `gen:api`      | Regenerates types from the API    |
| `docker:build` | Builds `medislot-web:local`       |
| `prepare`      | Installs the Git hooks            |

## Tests

```bash
pnpm test
pnpm e2e:install
pnpm test:e2e    # the API must be running with demo data
```

The browser test covers search, booking, confirmation, "my appointments" and cancellation. CI runs it against a real API, PostgreSQL and Redis.

## Docker

```bash
pnpm docker:build
```

## Structure

```
src/
  app/          routes (public, auth, patient, doctor, admin)
  features/     one folder per domain
  components/   shared interface
  lib/          API client and configuration
e2e/            Playwright test
```

## Known limits

- No payments, video, SMS or rescheduling.
- Changing the email address and deleting an account are not offered.
- A doctor's specialty and clinic cannot be changed.

## Docker image

On `main`, the CI publishes the image to `ghcr.io/sauravbarua/medislot-web` (tags `sha-<commit>` and `latest`) once the tests pass.

`API_INTERNAL_URL` and `NEXT_PUBLIC_APP_URL` are fixed when the image is built: the published image targets `http://api:4000` (Docker network) and `https://medislot.duckdns.org`. A different domain needs a rebuilt image. Deployment is described in the `medislot-deploy` repository.

## Troubleshooting

- **Pages without data:** check that the API responds and the value of `API_INTERNAL_URL`.
- **Type errors after an API change:** run `pnpm gen:api`.
- **AM/PM times or month-first dates:** native fields follow the browser language.
