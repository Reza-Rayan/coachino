# Coachino Frontend

**Coachino** is a modern, RTL-ready fitness coaching and athlete management platform designed to streamline the workflow between personal trainers and their clients. It provides dedicated workspaces for coaches to manage athlete rosters, build structured workout and nutrition programs (including AI-assisted drafts and reusable templates), and track client adherence, while giving athletes an intuitive dashboard to follow their daily plans, submit progress logs with weight trends and photos, and manage their body assessment profiles.

## Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling & UI:** Tailwind CSS, shadcn/ui, Lucide Icons
- **Server State & Networking:** TanStack React Query, Axios
- **Client State:** Zustand
- **Forms & Validation:** React Hook Form, Zod

## Core Modules

- **Authentication & Role Guard:** Session management, role-based routing (`COACH`, `CLIENT`, `ADMIN`), and account profile updates.
- **Coach Workspace (`/coach/*`):**
    - **Overview & Capacity:** Active client metrics, subscription limits, and quick actions.
    - **Athlete Management:** Client onboarding, coaching period extensions, and assessment reviews.
    - **Workout & Diet Builder:** Day-by-day program creation, reusable templates, and AI-assisted draft generation.
    - **Public Profile & Plans:** Coach storefront customization and service plan management.
- **Athlete Workspace (`/dashboard/*`):**
    - **Dashboard Overview:** Active coaches summary, adherence rate, and latest body weight stats.
    - **Programs (`/programs`, `/workouts`, `/diets`):** Unified and categorized views of assigned workout and nutrition plans.
    - **Progress Tracking (`/progress`):** Daily adherence logging, weight trend visualization, and progress photo uploads.
    - **Subscriptions & Assessments (`/subscriptions`):** Active coaching periods and detailed body assessment forms.

## Getting Started

### 1. Prerequisites

- Node.js 18+
- Running Coachino backend API (default: `http://localhost:5000`)

### 2. Installation

```bash
npm install
# or
pnpm install