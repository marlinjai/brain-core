---
title: Quickstart
description: A Hono API with tenant API keys and Brain Core's error handler in a few minutes
order: 1
summary: Builds a minimal Hono app that authenticates requests with Brain Core's tenant API key middleware, looks keys up by their SHA-256 hash, and answers every error in Brain Core's JSON shape, then calls it with a valid key, a wrong key and no key.
type: documentation
tags: [brain-core, quickstart, hono]
projects: [brain-core]
---

# Quickstart

Install the package and its peers:

```bash
npm install @marlinjai/brain-core zod hono
```

## A protected route

```ts
import { Hono } from 'hono';
import {
  ApiError,
  apiKeySchema,
  createAuthMiddleware,
  createErrorHandler,
  generateApiKey,
  hashApiKey,
  type BaseAppEnv,
  type BaseEnv,
  type BaseTenant,
} from '@marlinjai/brain-core';

type AppEnv = BaseAppEnv<BaseEnv>;

// Store only the hash. The key itself is shown to the customer once.
const key = generateApiKey();
const tenants = new Map<string, BaseTenant>([
  [await hashApiKey(key), { id: 't1', name: 'Example Shop', apiKeyHash: '', createdAt: 0, updatedAt: 0 }],
]);

const app = new Hono<AppEnv>();

app.use('*', async (c, next) => {
  c.set('requestId', crypto.randomUUID());
  await next();
});

app.use(
  '/v1/*',
  createAuthMiddleware({
    apiKeySchema,
    lookupTenant: async (_c, apiKey) => tenants.get(await hashApiKey(apiKey)) ?? null,
  }),
);

app.get('/v1/me', (c) => c.json({ tenant: c.get('tenant').name }));
app.get('/v1/missing', () => {
  throw ApiError.notFound('No such file');
});

app.onError(createErrorHandler<AppEnv>());
```

The handler reads `requestId` from the context for its log lines and `ENVIRONMENT` from `c.env`, so pass the environment when the app is called:

```ts
const env = { ENVIRONMENT: 'production' as const };
const call = (path: string, apiKey?: string) =>
  app.fetch(new Request(`http://localhost${path}`, apiKey ? { headers: { Authorization: `Bearer ${apiKey}` } } : {}), env);

await (await call('/v1/me', key)).json();      // { tenant: 'Example Shop' }
(await call('/v1/me')).status;                  // 401, "Missing Authorization header"
await (await call('/v1/me', 'sk_live_wrong')).json();
// { error: { code: 'UNAUTHORIZED', message: 'Invalid API key' } }
await (await call('/v1/missing', key)).json();
// { error: { code: 'NOT_FOUND', message: 'No such file' } }
```

On Node.js with `@hono/node-server`, `c.env` is not filled from `process.env`. Pass your values the same way: `serve({ fetch: (request) => app.fetch(request, env) })`.

## Next

- [Authentication](/brain-core/guides/authentication): the admin key and user token middlewares.
- [Errors](/brain-core/guides/errors): every factory method and the exact response shapes.
- [API keys](/brain-core/concepts/api-keys): how keys are generated, stored and compared.
