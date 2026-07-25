# FlowCut — Asynchronous Video Production System

FlowCut is an asynchronous video production pipeline management system built on a State Machine Engine model. It encapsulates resources, stores context history (Context Payload), and automates work handover between shifts.

---

## 🏗️ Project Structure (Standard Laravel)

The project follows a standard Laravel application architecture with React TypeScript integrated at the Frontend layer:

```
flowcut/
├── app/                  # Business Logic, Controllers, Models, Enums & State Machine Services
├── config/               # System configuration
├── database/             # Migrations, Seeders & Factories
│   └── migrations/       # Schema for projects, state_histories, shots...
├── public/               # Public assets after build
├── resources/            # Frontend Source Code
│   ├── js/               # React TypeScript Codebase
│   │   ├── Components/   # React Components (HandoverCard, KanbanBoard, ShiftModal...)
│   │   ├── Pages/        # React Pages (Dashboard, ProjectDetail...)
│   │   ├── Types/        # TypeScript Definitions (ProjectState, ContextPayload...)
│   │   └── app.tsx       # React App entry point
│   └── views/            # Main Blade template (app.blade.php)
├── routes/
│   ├── api.php           # API Endpoints for React Frontend
│   └── web.php           # Web Routes (Render Blade Entry Point)
├── .env.example
├── composer.json         # PHP Dependencies
├── package.json          # Node.js Dependencies (React, TS, Vite, Tailwind)
├── tsconfig.json         # TypeScript Configuration
└── vite.config.js        # Vite Config (Laravel + React plugin)
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Backend** | Laravel 11/12 (PHP 8.2+) |
| **Frontend** | React 18, TypeScript, Tailwind CSS, Lucide Icons |
| **Asset Bundler** | Vite (Laravel Vite Plugin) |
| **Authentication** | Laravel JWT |
| **Database** | MySQL 8.0+ / PostgreSQL |
| **Architecture** | State Machine Design Pattern, Context Payload Event Sourcing |

---

## 🚀 Getting Started

### Prerequisites

- **PHP**: >= 8.2
- **Composer**: >= 2.x
- **Node.js**: >= 18.x & npm / pnpm
- **Database**: MySQL / PostgreSQL

---

## 📌 State Machine Workflow

Each video project transitions sequentially through objective States. Every state transition must include a Context Payload:

```
[DRAFT]
  │
  ├──► [SCRIPT_READY]          (Script + Voiceover + 120 Prompts complete)
  ├──► [GEN_IMAGE_DAY_1]       (First 40/120 AI images complete)
  ├──► [GEN_IMAGE_DAY_2]       (80/120 AI images complete)
  ├──► [GEN_IMAGE_DAY_3]       (120/120 AI images complete — Assets Ready)
  ├──► [EDITING_SUBTITLE]      (Audio Timeline sync + Subtitle overlay)
  ├──► [REVIEWING]             (Draft render review)
  └──► [PUBLISHED]             (Final file exported / Uploaded to YouTube)
```

---

## 📋 Context Payload Schema

When an operator completes a shift and clicks **Submit Shift**, the system records the following JSON structure into the `state_histories` table:

```json
{
  "project_id": "VID_2607_ANIME01",
  "from_state": "GEN_IMAGE_DAY_1",
  "to_state": "GEN_IMAGE_DAY_2",
  "time_spent_minutes": 60,
  "context_payload": {
    "work_done": "Generated 40 images from Shot_01 to Shot_40 using Leonardo.ai",
    "output_url": "https://drive.google.com/drive/folders/xyz...",
    "notes_for_next": "Main character is using Anime XL style. Shot_12 had a left-hand error, fixed in Shot_12_v2.png. Next shift starts from Prompt #41."
  }
}
```

---

## 📡 Core API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/v1/projects` | List all projects (Kanban / List View) |
| `POST` | `/api/v1/projects` | Create a new video project |
| `GET` | `/api/v1/projects/{id}` | Project detail + latest shift context |
| `POST` | `/api/v1/projects/{id}/claim` | Claim a shift (task lock to prevent conflicts) |
| `POST` | `/api/v1/projects/{id}/shift-submit` | Submit shift, save Context Payload and transition state |
| `GET` | `/api/v1/projects/{id}/histories` | View full handover log (State Logs / Timeline) |

---

## 📦 Production Build

When deploying to a live server (Ubuntu / VPS):

```bash
# 1. Build frontend assets with Vite
npm run build

# 2. Optimize Laravel
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

---

## 📄 License

This project is protected under the **MIT License**. See the `LICENSE` file for details.
