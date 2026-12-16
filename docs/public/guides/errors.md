---
title: Errors
description: ApiError and its factory methods, and the JavaScript Object Notation (JSON) body every error becomes through createErrorHandler
order: 2
summary: The ApiError class with its seven factory methods and their status codes, how a service adds its own, and what createErrorHandler answers for an ApiError, a Zod validation error and any other exception, including the message hidden in production and what is logged.
type: documentation
tags: [brain-core, errors, hono, zod]
projects: [brain-core]
---

# Errors

## `ApiError`

`new ApiError(statusCode, code, message, details?)`, or one of its factory methods:

| Method | Status | `code` | Default message |
|---|---|---|---|
| `ApiError.badRequest(message, details?)` | 400 | `BAD_REQUEST` | none |
| `ApiError.unauthorized(message?)` | 401 | `UNAUTHORIZED` | `Unauthorized` |
| `ApiError.forbidden(message?)` | 403 | `FORBIDDEN` | `Forbidden` |
| `ApiError.notFound(message?)` | 404 | `NOT_FOUND` | `Not found` |
| `ApiError.conflict(message)` | 409 | `CONFLICT` | none |
| `ApiError.quotaExceeded(message?)` | 403 | `QUOTA_EXCEEDED` | `Quota exceeded` |
| `ApiError.internal(message?)` | 500 | `INTERNAL_ERROR` | `Internal server error` |

A service adds its own by extending the class:

```ts
class StorageError extends ApiError {
  static fileTooLarge(limit: number) {
    return new StorageError(413, 'FILE_TOO_LARGE', `Files are limited to ${limit} bytes`, { limit });
  }
}
```

## `createErrorHandler`

```ts
app.onError(createErrorHandler<AppEnv>());
```

Its type parameter needs `Bindings.ENVIRONMENT` and `Variables.requestId`, as `BaseAppEnv` has. Every answer is a JavaScript Object Notation (JSON) body of the shape `{ error: { code, message, details? } }` (exported as the type `ApiErrorResponse`):

| Thrown | Status | Body |
|---|---|---|
| `ApiError` | its `statusCode` | its `code` and `message`, and `details` when set |
| `ZodError` from the Zod validation library (from `schema.parse`) | 400 | `code: 'VALIDATION_ERROR'`, `message: 'Request validation failed'`, `details.errors`: `[{ path: 'user.email', message }]` |
| anything else | 500 | `code: 'INTERNAL_ERROR'`; the message is `An unexpected error occurred` when `c.env.ENVIRONMENT` is `'production'`, otherwise the error's own message |

Each error is also written to `console.error`, prefixed with the request's `requestId` (or `unknown` when no middleware set one). Set `requestId` in a first middleware, as in the [quickstart](/brain-core/quickstart).

## Errors in client libraries

`@marlinjai/brain-core/sdk` has the matching classes for software development kits (SDKs): `BrainSdkError` (`message`, `code`, `statusCode`, `details`) and its subclasses `AuthenticationError` (401), `NotFoundError` (404), `ValidationError` (400, with `errors`), `QuotaExceededError` (403), `ConflictError` (409) and `NetworkError` (no status, with `originalError`). See the [SDK overview](/brain-core/sdk).
