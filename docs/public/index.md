---
title: Brain Core
layout: overview
description: Shared building blocks for Brain services on Hono, application programming interface (API) key auth, crypto, errors, types and schemas
order: 0
icon: "⚙️"
summary: Brain Core (@marlinjai/brain-core) is the small library the Brain services share. It holds the code every service would otherwise copy, such as authentication middlewares for Hono, API (application programming interface) key hashing, one error class with a matching error handler, base types and a few Zod schemas. A second entry point serves client libraries with error classes and retry defaults.
audience: Developers who build a Brain service on Hono, or a client library (software development kit, SDK) that talks to one.
features:
  - title: API key authentication
    description: A Hono middleware that checks a tenant API key from the Authorization header.
    href: ./guides/authentication.md
  - title: Admin key and user token authentication
    description: One middleware for a single admin key, and one for user tokens read from a header or a cookie.
    href: ./guides/authentication.md
  - title: One error shape
    description: ApiError with a factory method per status, and an error handler that turns ApiError, Zod (schema validation) errors and anything else into one JSON (JavaScript Object Notation) body.
    href: ./guides/errors.md
  - title: API key crypto
    description: Generate keys, hash them with SHA-256 (Secure Hash Algorithm 256-bit), verify them with a constant-time comparison, and generate ids.
    href: ./concepts/api-keys.md
  - title: Base types and schemas
    description: Shared tenant, workspace, user and environment types, plus Zod schemas for ids, API keys, cursors and workspace slugs.
    href: ./sdk/index.md
  - title: Client SDK entry
    description: A second import path with error classes and retry and timeout defaults for client libraries, needing neither Hono nor Zod.
    href: ./sdk/reference/brain-core-sdk.md
access: |-
  Install it from npm with `npm install @marlinjai/brain-core zod hono`. `zod` and `hono` are optional peer dependencies: a client library that imports only `@marlinjai/brain-core/sdk` needs neither.

  The package runs wherever the Web Crypto API (`crypto.getRandomValues`, `crypto.subtle.digest`, `crypto.randomUUID`) is a global, which includes Node.js 22.18 and later (the supported range is `^22.18.0 || >=24.11.0`), Deno, Bun and edge runtimes.

  Upgrading from an earlier major version: [Upgrading](./guides/upgrading.md).
quickstart: ./quickstart.md
reference: ./sdk/index.md
anchors:
  access: install
  features: what-is-in-it
type: documentation
tags: [brain-core, overview, hono, auth, errors]
projects: [brain-core]
---

## Entry points

Brain Core holds the code every Brain service would otherwise copy, built for [Hono](https://hono.dev). Storage Brain is built on it, and so are the SDKs that talk to Brain services.

It has two entry points:

| Import | For | Needs |
|---|---|---|
| `@marlinjai/brain-core` | servers: middlewares, crypto, errors, types, schemas | `zod` 4.6.7 or later; `hono` 4 for the middleware and handler types |
| `@marlinjai/brain-core/sdk` | client libraries: error classes, retry and timeout defaults | nothing |

Both are published as ECMAScript (ES) modules and CommonJS, with type declarations that need no runtime-specific types.
