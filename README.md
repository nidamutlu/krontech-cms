# Krontech.com — Headless CMS

A content-managed, multilingual, SEO-ready rebuild of the krontech.com corporate
website. Includes a headless CMS, a public site, an admin panel, and a
containerized environment that boots with a single command.

## Tech Stack

- **Frontend:** Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Backend:** NestJS, TypeScript
- **Database:** PostgreSQL 16 · **Cache:** Redis 7
- **Auth:** JWT + bcrypt
- **Testing:** Jest + Supertest
- **Infra:** Docker + Docker Compose

## Quick Start

```bash
cp .env.example .env
docker compose up -d --build
```

| Service       | URL                            |
|---------------|--------------------------------|
| Public site   | http://localhost:3000          |
| Admin panel   | http://localhost:3000/admin    |
| REST API      | http://localhost:4000/api      |
| API docs      | http://localhost:4000/api/docs |

The database is seeded automatically on first boot.

Default accounts (configurable via `.env`):

```
admin@krontech.local  / Admin123!     (admin)
editor@krontech.local / Editor123!    (editor)
```

## Architecture

```
Browser → Next.js (SSR/ISR, :3000) → NestJS API (:4000) → PostgreSQL + Redis
```

The backend is split into feature modules (`auth`, `pages`, `products`,
`posts`, `media`, `forms`, `redirects`, `audit`). Frontend and backend are
separate, stateless containers and can be scaled independently.

## Content Model

Content is stored as relational entities in PostgreSQL. Multilingual fields use
JSONB keyed by locale (`{ en: {...}, tr: {...} }`).

Key entities: **Page**, **Product**, **Post**, **Media**, **FormSubmission**,
**Redirect**, **User**, **AuditLog**, **PageVersion**.

Pages, products and posts carry their content as typed **content blocks**
(`hero`, `features`, `stats`, `faq`, `cta`, `richText`) — editors compose pages
by adding and reordering blocks instead of editing raw HTML.

## Features

- **Multilingual** — `/en` and `/tr` routing with hreflang
- **SEO** — meta tags, canonical URLs, Open Graph, dynamic sitemap, robots.txt
- **GEO** — schema.org JSON-LD, semantic HTML, FAQ structured data
- **Publishing** — draft/publish, scheduled publishing, preview links, page
  versioning, audit log
- **Caching** — three layers (CDN → Next.js ISR → Redis), pattern-based
  invalidation on publish
- **Admin panel** — manage pages, products, posts, media, forms and redirects
- **URL migration** — editable redirect table (301/302) to preserve old URLs

## Testing

```bash
cd backend
npm test          # unit tests (Jest)
npm run test:e2e  # integration tests (Supertest)
```

## Technical Decisions

- **NestJS** — modular structure keeps a multi-feature CMS backend organized.
- **REST over GraphQL** — predictable access patterns; trivially cacheable.
- **JSONB translations** — keeps multilingual content in one row.
- **ISR** — pre-rendered pages that still reflect content updates.

## Environment Variables

Copy `.env.example` to `.env`. Key variables: `POSTGRES_*`,
`DATABASE_SYNCHRONIZE` (set `false` in production), `JWT_SECRET`,
`ADMIN_*` / `EDITOR_*`, `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_SITE_URL`.

## Project Structure

```
krontech-cms/
├── backend/      NestJS API (feature modules)
├── frontend/     Next.js app (public site + admin)
├── docker-compose.yml
└── .env.example
```
