---
title: Brain Core
description: Shared building blocks for Brain services on Hono, application programming interface (API) key auth, crypto, errors, types and schemas
order: 0
icon: "⚙️"
summary: Brain Core (@marlinjai/brain-core) is the small library the Brain services share. It has Hono middlewares for API key, admin key and user token authentication, SHA-256 API key hashing with constant-time comparison, the ApiError class with a Hono error handler, base types, Zod schemas, and an SDK entry with error classes and retry defaults for client libraries.
type: documentation
tags: [brain-core, overview, hono, auth, errors]
projects: [brain-core]
---

# Brain Core

`@marlinjai/brain-core` holds the code every Brain service would otherwise copy: authentication middlewares for [Hono](https://hono.dev), application programming interface (API) key generation and hashing, one error class with a matching error handler, base types and a few Zod schemas. Storage Brain is built on it, and so are the software development kits (SDKs) that talk to Brain services.

It has two entry points:

| Import | For | Needs |
|---|---|---|
| `@marlinjai/brain-core` | servers: middlewares, crypto, errors, types, schemas | `zod` 4.6.7 or later; `hono` 4 for the middleware and handler types |
| `@marlinjai/brain-core/sdk` | client libraries: error classes, retry and timeout defaults | nothing |

Both are published as ES modules and CommonJS, with type declarations that need no runtime-specific types.

## Install

```bash
npm install @marlinjai/brain-core zod hono
```

`zod` and `hono` are optional peer dependencies: a client library that imports only `@marlinjai/brain-core/sdk` needs neither. The package runs wherever the Web Crypto API (`crypto.getRandomValues`, `crypto.subtle.digest`, `crypto.randomUUID`) is a global, which includes Node.js 22.18 and later (the supported range is `^22.18.0 || >=24.11.0`), Deno, Bun and edge runtimes.

## What is in it

- [Authentication](/brain-core/guides/authentication): `createAuthMiddleware` (tenant API keys), `createAdminAuthMiddleware` (one admin key), `createUserAuthMiddleware` (user tokens from a header or a cookie).
- [Errors](/brain-core/guides/errors): `ApiError` with factory methods per status, and `createErrorHandler`, which turns `ApiError`, Zod (schema validation) errors and anything else into one JavaScript Object Notation (JSON) shape.
- [API keys](/brain-core/concepts/api-keys): `generateApiKey`, `hashApiKey`, `verifyApiKey`, `timingSafeEqual`, `generateId`.
- Base types (`BaseTenant`, `BaseWorkspace`, `BaseUser`, `BaseEnv`, `BaseAppEnv` and others) and schemas (`uuidSchema`, `apiKeySchema`, `cursorSchema`, `workspaceSlugSchema`), see the [SDK overview](/brain-core/sdk).

Start with the [quickstart](/brain-core/quickstart). Upgrading from an earlier major version: [Upgrading](/brain-core/guides/upgrading).
