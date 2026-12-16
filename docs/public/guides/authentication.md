---
title: Authentication
description: Tenant API keys, one admin key, and user tokens from a header or a cookie, as Hono middlewares
order: 1
summary: How Brain Core's three Hono middlewares authenticate a request, createAuthMiddleware for tenant API keys with a lookup callback, createAdminAuthMiddleware for a single admin key compared in constant time, and createUserAuthMiddleware for user tokens from a Bearer header or a cookie, with every 401 message they answer.
type: documentation
tags: [brain-core, auth, middleware, hono, api-keys]
projects: [brain-core]
---

# Authentication

All three middlewares throw `ApiError.unauthorized(...)` (status 401, code `UNAUTHORIZED`) when a request is refused, so register [`createErrorHandler`](/brain-core/guides/errors) or your own `onError` to turn that into a response.

## Tenant application programming interface (API) keys: `createAuthMiddleware`

```ts
app.use('/v1/*', createAuthMiddleware({
  apiKeySchema,                                   // any Zod schema for strings
  lookupTenant: async (c, apiKey) => findTenantByKeyHash(await hashApiKey(apiKey)),
}));
// later: c.get('tenant')
```

For each request it reads `Authorization: Bearer <key>`, checks the key's format with `apiKeySchema` before any lookup, calls `lookupTenant(c, key)`, and stores the result under `tenant` on the context. Return `null` from `lookupTenant` for an unknown key.

| Request | Message |
|---|---|
| no `Authorization` header | `Missing Authorization header` |
| header not starting with `Bearer ` | `Invalid Authorization header format. Expected: Bearer {api_key}` |
| key fails `apiKeySchema` | `Invalid API key format` |
| `lookupTenant` returns `null` | `Invalid API key` |

The exported `apiKeySchema` accepts keys starting with `sk_live_` or `sk_test_`. Store only hashes and look keys up by hash, see [API keys](/brain-core/concepts/api-keys).

## One admin key: `createAdminAuthMiddleware`

```ts
admin.use('*', createAdminAuthMiddleware());
```

It compares `Authorization: Bearer <key>` with `c.env.ADMIN_API_KEY`. Keys of different byte length are refused at once; keys of equal length are compared in constant time, with the runtime's `crypto.subtle.timingSafeEqual` where one exists and a constant-time loop otherwise.

| Request | Message |
|---|---|
| no header, or not `Bearer ` | `Missing admin key` |
| `ADMIN_API_KEY` not set in `c.env` | `Admin endpoint not configured` |
| wrong key | `Invalid admin key` |

On Node.js, `c.env` is whatever you pass to `app.fetch(request, env)`; it is not read from `process.env` by itself.

## User tokens: `createUserAuthMiddleware`

```ts
app.use('/account/*', createUserAuthMiddleware({
  verifyToken: async (c, token) => verifySession(token),  // a user, or null
  tokenSource: 'cookie',          // 'bearer' (default) or 'cookie'
  cookieName: 'session',          // required with 'cookie'
  contextKey: 'user',             // default 'user'
}));
// later: c.get('user')
```

With `tokenSource: 'bearer'` the token comes from `Authorization: Bearer <token>`; with `'cookie'` from the named cookie in the `Cookie` header. `verifyToken` decides what a valid token is (a JSON Web Token (JWT) check, a session lookup) and returns the user or `null`. Creating the middleware with `tokenSource: 'cookie'` and no `cookieName` throws at once.

| Request | Message |
|---|---|
| bearer: no header | `Missing Authorization header` |
| bearer: not `Bearer `, or `Bearer` with no token (header values are trimmed, so `Bearer ` arrives as `Bearer`) | `Invalid Authorization header format. Expected: Bearer {token}` |
| cookie: cookie absent or empty | `Missing <cookieName> cookie` |
| `verifyToken` returns `null` | `Invalid or expired token` |
