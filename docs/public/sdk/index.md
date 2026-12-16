---
title: SDK overview
description: Everything Brain Core exports from its server and SDK entry points, with links to the generated reference
order: 4
summary: Lists the exports of @marlinjai/brain-core (middlewares, crypto helpers, ApiError and the error handler, base types, Zod schemas, constants) and of @marlinjai/brain-core/sdk (SDK error classes, RETRY_CONFIG, DEFAULT_TIMEOUT, DEFAULT_MAX_RETRIES), with what each is for and a link to the generated reference.
type: documentation
tags: [brain-core, sdk, exports, reference]
projects: [brain-core]
---

# SDK overview

The software development kit (SDK) surface of Brain Core: what its two entry points export.

Every export with its full signature is in the [generated reference](/brain-core/sdk/reference). This page says what each is for.

## `@marlinjai/brain-core`

| Export | Kind | What it is |
|---|---|---|
| `createAuthMiddleware`, `AuthMiddlewareOptions` | middleware | tenant API keys, see [Authentication](/brain-core/guides/authentication) |
| `createAdminAuthMiddleware` | middleware | one admin key from `c.env.ADMIN_API_KEY` |
| `createUserAuthMiddleware`, `UserAuthMiddlewareOptions` | middleware | user tokens from a header or cookie |
| `ApiError`, `createErrorHandler` | errors | see [Errors](/brain-core/guides/errors) |
| `generateApiKey`, `hashApiKey`, `verifyApiKey`, `timingSafeEqual`, `generateId` | crypto | see [API keys](/brain-core/concepts/api-keys) |
| `uuidSchema`, `apiKeySchema`, `cursorSchema`, `workspaceSlugSchema` | Zod schemas | a universally unique identifier (UUID); a key starting with `sk_live_` or `sk_test_`; an optional standard base64 cursor; a slug of 1 to 100 lowercase letters, digits and inner hyphens |
| `API_KEY_PREFIX_LIVE`, `API_KEY_PREFIX_TEST`, `RETRY_CONFIG` | constants | `sk_live_`, `sk_test_`, and the retry defaults below |

Types:

- `BaseTenant` (`id`, `name`, `apiKeyHash`, `createdAt`, `updatedAt`) and `BaseWorkspace` (`id`, `tenantId`, `name`, `slug`, `metadata`): the fields every service's tenant and workspace have; services extend them with their own, such as quotas.
- `BaseUser` (`id`, `email`, `createdAt`, `updatedAt`), `BaseUserContext`, `BaseTenantContext`.
- `BaseEnv` (`ENVIRONMENT`, optional `ADMIN_API_KEY`), `BaseVariables` (`tenant`, `requestId`) and `BaseAppEnv<Bindings, Variables>`, the Hono environment type built from them.
- `ApiErrorResponse`: the `{ error: { code, message, details? } }` JavaScript Object Notation (JSON) body every error becomes.

Timestamps in the base types are numbers; what they count is up to the service.

## `@marlinjai/brain-core/sdk`

For client libraries of Brain services. It imports nothing from Hono or Zod.

| Export | What it is |
|---|---|
| `BrainSdkError` | base class: `message`, `code`, optional `statusCode` and `details` |
| `AuthenticationError`, `NotFoundError`, `ValidationError`, `QuotaExceededError`, `ConflictError`, `NetworkError` | subclasses with codes `AUTHENTICATION_ERROR` (401), `NOT_FOUND` (404), `VALIDATION_ERROR` (400, with `errors`), `QUOTA_EXCEEDED` (403), `CONFLICT` (409), `NETWORK_ERROR` (no status, with `originalError`) |
| `RETRY_CONFIG` | `{ maxAttempts: 3, initialDelayMs: 1000, maxDelayMs: 10000, backoffMultiplier: 2 }` |
| `DEFAULT_TIMEOUT`, `DEFAULT_MAX_RETRIES` | `30000` milliseconds and `3` |

These are values for an SDK to use; Brain Core itself makes no requests and retries nothing.
