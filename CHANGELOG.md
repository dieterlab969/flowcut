# Changelog

All notable changes to **FlowCut** are documented here.  
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).  
Versioning follows [Semantic Versioning](https://semver.org/).

---

## [Unreleased]

_Upcoming changes go here before a release is tagged._

---

## [0.2.0] - 2026-07-27

### Added — Internationalisation (i18n)

- Integrated `react-i18next` / `i18next` for runtime language switching.
- `resources/js/i18n.ts` — bootstrap: default `lng: 'en'`, `fallbackLng: 'en'`
  (English key = English text; no `en.json` required).
- `resources/js/locales/vi.json` — Vietnamese translations covering all
  user-facing strings across every page and component (~60 keys).
- `LanguageSwitcher` component — **EN | VI** pill toggle in the header,
  styled to match the existing view-mode toggle.
  Appears on: Login (top-right), Dashboard header, ProjectDetail header.
- All pages and components updated to use `useTranslation` / `t()`:
  `Login`, `Dashboard`, `ProjectDetail`, `KanbanBoard`, `HandoverCard`,
  `ShiftModal`, `NewProjectModal`, `StateBadge`, `StateTimeline`.
- `STATE_LABELS` translated at every render point so pipeline state names
  switch language immediately without a page reload.
- i18next interpolation used for dynamic strings:
  `t('Claimed by {{name}}', { name })` and
  `t('Handover Log ({{count}} entries)', { count })`.

---

## [0.1.0] - 2026-07-25

### Added — Initial FlowCut release

#### Backend (Laravel)

- `ProjectState` enum — 8-state linear pipeline
  (`DRAFT → SCRIPT_READY → GEN_IMAGE_DAY_1 → GEN_IMAGE_DAY_2 →
  GEN_IMAGE_DAY_3 → EDITING_SUBTITLE → REVIEWING → PUBLISHED`)
  with `next()`, `label()`, `allowedTransitions()`, `isTerminal()`.
- `Project` model — state machine fields, claim logic helpers.
- `StateHistory` model — per-shift context payload record.
- `User` model — JWT subject interface, relations to projects and histories.
- Migrations: `projects`, `state_histories`.
- Seeder: demo operator `operator@flowcut.dev` + 2 sample projects with history.
- JWT authentication via `tymon/jwt-auth`; SQLite for the development database.

#### API endpoints

| Method | Path | Description |
|--------|------|-------------|
| `POST` | `/api/v1/auth/register` | Register operator |
| `POST` | `/api/v1/auth/login` | Login — returns JWT |
| `POST` | `/api/v1/auth/logout` | Invalidate token |
| `POST` | `/api/v1/auth/refresh` | Refresh JWT |
| `GET` | `/api/v1/auth/me` | Authenticated user |
| `GET` | `/api/v1/projects` | List all projects |
| `POST` | `/api/v1/projects` | Create project |
| `GET` | `/api/v1/projects/{id}` | Project detail + history |
| `POST` | `/api/v1/projects/{id}/claim` | Claim a shift |
| `POST` | `/api/v1/projects/{id}/shift-submit` | Submit shift + advance state |
| `GET` | `/api/v1/projects/{id}/history` | Full handover log |

#### Frontend (React 19 + TypeScript + Tailwind v4)

- `AuthContext` — JWT stored under `flowcut_token`; auto-redirect on 401.
- `Dashboard` — stat cards, Kanban view, list view, New Project modal.
- `ProjectDetail` — pipeline timeline, latest context card, handover log,
  claim / submit-shift actions.
- `KanbanBoard` — one column per pipeline state, colour-coded by state.
- `StateBadge`, `StateTimeline`, `HandoverCard`, `ShiftModal`,
  `NewProjectModal` components.
- Vite build with `base: '/'` for root-relative asset paths.

---

[Unreleased]: https://github.com/your-org/flowcut/compare/v0.2.0...HEAD
[0.2.0]: https://github.com/your-org/flowcut/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/your-org/flowcut/releases/tag/v0.1.0
