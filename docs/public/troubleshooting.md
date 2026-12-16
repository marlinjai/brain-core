---
title: Troubleshooting
description: Common errors when using Brain Core and what to do about them
order: 7
summary: Fixes for the problems most often met with Brain Core, admin requests refused with "Admin endpoint not configured" on Node.js, every request logged with requestId unknown, error details shown in production, a type error about D1Database, Zod peer conflicts, cookie middleware throwing at start, and a test key refused by a custom schema.
type: documentation
tags: [brain-core, troubleshooting, errors]
projects: [brain-core]
---

# Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| Every admin request answers 401 `Admin endpoint not configured` | `createAdminAuthMiddleware` reads `c.env.ADMIN_API_KEY`, and on Node.js `c.env` is not filled from `process.env` | Pass the value: `app.fetch(request, { ENVIRONMENT, ADMIN_API_KEY: process.env.ADMIN_API_KEY })`. |
| Error log lines start with `[unknown]` | No middleware set `requestId` on the context | Set it in a first middleware, as in the [quickstart](/brain-core/quickstart). |
| Unexpected errors show their real message to clients | `c.env.ENVIRONMENT` is not `'production'` | Pass `ENVIRONMENT: 'production'` in production. Only then is the message replaced by `An unexpected error occurred`. |
| Validation errors answer 500 instead of 400 | The thrown error is not a Zod `ZodError`, for example a Zod 3 error from a second copy of Zod | Install one Zod 4.6.7 or later, so your schemas and Brain Core share it. |
| `Cannot find name 'D1Database'` when typechecking | Brain Core 2.x declared a Cloudflare D1 (Cloudflare's hosted SQLite database) binding in `BaseEnv` | Upgrade to 3.0, see [Upgrading](/brain-core/guides/upgrading). |
| `cookieName is required when tokenSource is "cookie"` at start | `createUserAuthMiddleware({ tokenSource: 'cookie' })` without `cookieName` | Pass the cookie's name. |
| A key starting with `sk_test_` is refused with `Invalid API key format` | You passed your own `apiKeySchema` that only allows `sk_live_` | Use the exported `apiKeySchema`, which accepts both prefixes. |
| `crypto is not defined` | A runtime without the Web Crypto API as a global (Node.js before 19) | Use a supported Node.js version (`^22.18.0 || >=24.11.0`). |
