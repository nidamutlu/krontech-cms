# Krontech CMS – Modern Corporate Website Platform

A production-grade, full-stack CMS-driven corporate website inspired by [krontech.com](https://krontech.com). Built as a modern, premium reimagining of the original site with a fully managed backend, multilingual support, SEO/GEO optimization, JWT-secured admin panel, and a polished enterprise-SaaS frontend.

## Stack

| Layer        | Tech                                                          |
|--------------|---------------------------------------------------------------|
| Frontend     | Next.js 14 (App Router) + TypeScript + TailwindCSS + Framer Motion |
| Backend      | NestJS 10 + TypeScript + TypeORM + Passport JWT + Swagger     |
| Database     | PostgreSQL 16                                                 |
| Cache        | Redis 7                                                       |
| Container    | Docker + Docker Compose                                       |
| Tests        | Jest (unit + e2e/integration)                                 |

### Why NestJS over Spring Boot?

A Node/TS backend keeps the entire stack in one language with **shared DTO shapes** between Next.js and the API, faster cold-start in dev, and out-of-the-box Passport JWT, class-validator, TypeORM, and Swagger modules — ideal for a CMS where the API surface evolves quickly.

## Features

- 🎨 **Premium modern frontend** — hero animations, product cards, blog cards, micro-interactions
- 🌍 **Multilingual** — `/en` and `/tr` routing with content translations
- 🔐 **JWT auth** with `admin` / `editor` roles
- 📝 **CMS** — pages, products, blog posts, media, form submissions
- 🧩 **Structured content blocks** — GEO-friendly (hero / features / FAQ / richText / cta / stats)
- 🚀 **SEO** — dynamic sitemap.xml, robots.txt, OpenGraph, hreflang, JSON-LD structured data
- ⚡ **Caching** — Redis-backed application cache layer with publish-time invalidation
- 📤 **Forms** — contact / demo request with validation, admin listing
- 📚 **Swagger docs** at `/api/docs`
- ✅ **Tests** — unit (Jest) + integration/e2e (Supertest)

## Getting Started

### Prerequisites

- Docker 24+ and Docker Compose v2
- (Nothing else required — everything runs in containers)

### Run

```bash
git clone <this-repo>
cd krontech-cms
cp .env.example .env
docker compose up --build
```

That's it. Wait ~60–90 seconds for the first build. Then open:

| URL                                      | What                       |
|------------------------------------------|----------------------------|
| http://localhost:3000                    | Public website (English)   |
| http://localhost:3000/tr                 | Public website (Turkish)   |
| http://localhost:3000/admin/login        | Admin panel login          |
| http://localhost:4000/api/docs           | Swagger API docs           |
| http://localhost:4000/health             | Health check               |

### Default credentials

(seeded automatically on first boot)

- **Admin:** `admin@krontech.local` / `Admin123!`
- **Editor:** `editor@krontech.local` / `Editor123!`

The seed also creates 5 sample products (Kron PAM, AAA, Telemetry Pipeline, etc.), 3 blog posts, and a home page block layout.

## Project Layout

```
krontech-cms/
├── docker-compose.yml
├── .env.example
├── backend/        NestJS API
└── frontend/       Next.js App Router
```

## Running Tests

```bash
# Backend unit tests
docker compose exec backend npm test

# Backend e2e/integration tests
docker compose exec backend npm run test:e2e
```

## Architecture Notes

- **Cache strategy:** Public read endpoints (`GET /products`, `GET /posts`, `GET /pages/:slug`) are wrapped by a Redis cache service with 5-minute TTL. On any `POST/PATCH/DELETE` from the admin, the affected cache namespace is invalidated.
- **Multilingual model:** Each content entity carries `translations: { en: {...}, tr: {...} }` JSONB columns — flexible, schema-free per-language fields without N+1 joins.
- **Content blocks:** Pages are composed of an ordered array of typed blocks (hero, features, stats, faq, cta, richText). The frontend's `BlockRenderer` renders each by type, so the marketing team can rearrange pages from the admin without touching code.
- **Draft / Publish:** Every CMS entity has a `status` field (`draft` / `published`). Public routes only fetch `published`. Preview tokens (?preview=) bypass this for editors.
- **SEO/GEO:** Every entity has `seo` JSONB (title, description, canonical, ogImage, structuredData). The frontend emits JSON-LD on detail pages and FAQ blocks render as `FAQPage` schema for LLM consumption.

## Production Deployment

The `Dockerfile`s are multi-stage and produce slim production images. For real production:

1. Use a managed Postgres + Redis (RDS / ElastiCache / Upstash)
2. Put the frontend behind a CDN (CloudFront / Cloudflare) — `next.config.mjs` is already configured for `output: standalone`
3. Set strong `JWT_SECRET` and unique admin credentials
4. Configure S3-compatible storage for `/uploads` (current MVP stores media metadata in DB; the upload handler is wired for S3 swap)

## License

MIT
