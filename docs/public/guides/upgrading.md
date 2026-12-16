---
title: Upgrading
description: What changes between Brain Core's major versions and what to do in your code
order: 3
summary: Upgrade steps from Brain Core 1.x to 2.0 (Zod 4.6.7 or later as peer) and from 2.x to 3.0 (BaseEnv without the DB binding, type declarations without Cloudflare Workers types).
type: documentation
tags: [brain-core, upgrade, migration, zod]
projects: [brain-core]
---

# Upgrading

## 2.x to 3.0

`BaseEnv` no longer has `DB: D1Database` (a binding to Cloudflare D1, Cloudflare's hosted SQLite database). It now holds only what Brain Core reads from `c.env`: `ENVIRONMENT` and the optional `ADMIN_API_KEY`. The package's type declarations no longer reference Cloudflare Workers types, so they typecheck in any project, also with `skipLibCheck: false`.

If your bindings relied on `DB` from `BaseEnv`, declare it in your own type:

```ts
import type { BaseAppEnv, BaseEnv } from '@marlinjai/brain-core';

interface Bindings extends BaseEnv {
  DB: D1Database; // from @cloudflare/workers-types in your project
}
type AppEnv = BaseAppEnv<Bindings>;
```

Nothing else changed: the middlewares, crypto helpers, errors and schemas behave as in 2.0.

## 1.x to 2.0

The `zod` peer dependency is `^4.6.7` (1.x accepted Zod 3 or 4). Install Zod 4.6.7 or later. Code that catches Zod errors itself reads `error.issues`; `createErrorHandler` already does. `hono` stays at `^4.0.0`.
