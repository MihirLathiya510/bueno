  # CLAUDE.md

## Bueno

A minimal full-stack starter template focused on speed, clarity, and low setup friction.

Bueno is not a framework.

It is a reusable starting point for quickly building:

* APIs
* dashboards
* AI tools
* SaaS products
* internal tools
* experiments

The goal is to reduce repetitive setup work while keeping the architecture understandable and replaceable.

---

# Core Philosophy

## 1. Simplicity First

The system should remain:

* obvious
* readable
* grep-friendly
* easy to delete from
* easy to modify

Avoid abstraction unless real pain exists.

---

## 2. Fast Time To First Feature

The template should optimize for:

```txt
clone → install → dev → ship
```

NOT:

* architecture cleverness
* enterprise ceremony
* theoretical purity

---

## 3. Delete What You Don’t Use

Every major component should be removable.

Examples:

* delete Next.js app
* delete Svelte app
* switch Bun/Deno runtime
* remove Docker
* remove auth

without breaking unrelated parts.

If removing one folder breaks the system, the architecture is too coupled.

---

## 4. Runtime Is Infrastructure

The product should not depend heavily on:

* Bun
* Deno
* Next.js
* SvelteKit

Frameworks and runtimes are transport layers, not business logic.

Business logic should remain portable.

---

## 5. Prefer Standards Over Magic

Prefer:

* native fetch
* web standards
* TypeScript
* SQL understanding
* lightweight libraries

Avoid:

* hidden framework behavior
* heavy abstractions
* unnecessary meta-programming

---

# Tech Stack

## Runtime

* Bun (default)
* Deno (optional)

## Backend

* Hono

## Frontend

* SvelteKit
* Next.js

## ORM

* Drizzle ORM

## Database

* PostgreSQL

## Validation

* Zod

## Monorepo

* Turborepo

---

# Repository Structure

```txt
apps/
  api/
    src/
      modules/
      middleware/
      routes/

    app.ts
    bun.ts
    deno.ts

  web-next/
  web-svelte/

packages/
  db/
  shared/

tooling/

.env.example
turbo.json
package.json
```

---

# Architecture Rules

## apps/api

Contains runtime-specific backend setup.

Responsibilities:

* routes
* middleware
* request handling
* runtime bootstrapping

Should remain thin.

Business logic belongs inside modules or shared packages.

---

## app.ts

Framework-independent app creation.

Example responsibilities:

* register routes
* register middleware
* export app instance

Should avoid runtime-specific APIs.

---

## bun.ts

Bun runtime entrypoint.

Only contains:

* Bun.serve()
* runtime-specific configuration

---

## deno.ts

Deno runtime entrypoint.

Only contains:

* Deno.serve()
* permissions/runtime-specific configuration

---

# Modules

Backend uses feature-based modular structure.

Example:

```txt
modules/
  auth/
  users/
  billing/
```

Each module contains:

```txt
users/
  user.routes.ts
  user.service.ts
  user.schema.ts
  user.types.ts
```

Avoid giant global folders like:

* controllers/
* services/
* utils/

for the entire application.

Keep related code together.

---

# packages/db

Shared database layer.

Contains:

* drizzle schema
* migrations
* db client

Example:

```txt
packages/db/
  schema/
  migrations/
  client.ts
```

All applications import database access from here.

---

# packages/shared

Contains:

* shared types
* constants
* utilities

Only include code genuinely shared across apps.

Avoid turning shared into a dumping ground.

---

# Frontend Philosophy

Both frontends are optional.

Delete unused frontend directories immediately after project creation.

## web-next

Use when:

* SEO matters
* React ecosystem needed
* server-heavy rendering required

## web-svelte

Use when:

* simplicity matters
* lightweight frontend desired
* faster iteration preferred

---

# Dependency Philosophy

Prefer:

* fewer dependencies
* lightweight libraries
* explicit behavior

Before adding a dependency ask:

1. Does native platform already solve this?
2. Is this dependency stable?
3. Is it worth long-term maintenance cost?

Avoid dependency bloat.

---

# Code Style

## Priorities

1. Readability
2. Predictability
3. Simplicity
4. Maintainability
5. Performance

Clever code is discouraged.

---

# Naming

Prefer:

* explicit names
* boring names
* understandable names

Good:

```ts
createUser()
getInvoice()
validateSession()
```

Bad:

```ts
process()
handle()
manager()
factory()
```

---

# Error Handling

Errors should:

* fail loudly during development
* be easy to trace
* contain useful context

Avoid silent failures.

---

# Environment Variables

All environment variables should be centralized.

Avoid direct process.env usage throughout the codebase.

Use:

```txt
shared/env.ts
```

---

# Validation

Validate:

* request bodies
* query params
* environment variables
* external API responses

Prefer explicit validation over assumptions.

---

# Performance Philosophy

Focus on:

* fast startup
* low complexity
* low cognitive load

Avoid premature optimization.

Simple systems are often faster systems.

---

# Non-Goals

Bueno is NOT:

* a framework
* enterprise architecture showcase
* abstraction experiment
* low-code platform
* plugin ecosystem

It is a practical starting point.

---

# Guiding Principle

The best template is the one that disappears once development begins.

The project should feel like:

* normal code
* normal folders
* normal tooling

No magic.

No hidden behavior.

No lock-in.
