# Coachino Backend API

Backend service for **Coachino** — an online fitness coaching and workout/nutrition management platform built with **NestJS**, **TypeORM**, and **PostgreSQL**.

## Tech Stack

- **Framework:** NestJS (Node.js / TypeScript)
- **Package Manager:** pnpm
- **Database & ORM:** PostgreSQL, TypeORM
- **Authentication:** Passwordless OTP, JWT + HttpOnly Refresh Token Rotation
- **Documentation:** Swagger / OpenAPI

## Getting Started

### 1. Prerequisites

- **Node.js** >= 20
- **pnpm** >= 9
- **PostgreSQL** >= 15

### 2. Installation

```bash
pnpm install
```

### 3. Environment Setup

Copy `.env.example` to `.env` and fill in your local configuration:

```bash
cp .env.example .env
```

> **Note:** `JWT_ACCESS_SECRET` and `JWT_REFRESH_SECRET` must each be at least **32 characters** long:
> ```bash
> node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
> ```

### 4. Seed Initial Data

Populate the database with default `ADMIN`, `COACH`, and `CLIENT` accounts:

```bash
pnpm run seed
```

### 5. Run the Server

```bash
# Development
pnpm run start:dev

# Production
pnpm run build
pnpm run start:prod
```

## Endpoints

- **Root:** `http://localhost:5000/`
- **Swagger UI:** `http://localhost:5000/api/v1/docs`