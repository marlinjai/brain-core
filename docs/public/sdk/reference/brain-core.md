---
title: "@marlinjai/brain-core"
description: "Every export of @marlinjai/brain-core, generated from its source with TypeDoc"
order: 2
type: documentation
tags: [brain-core, sdk, reference, generated]
projects: [brain-core]
---

# @marlinjai/brain-core

Server entry: Hono authentication middlewares, API key crypto, ApiError and the error handler, base types and Zod schemas.

## Classes

### ApiError

Base API error class shared across Brain services.
Services can extend this to add domain-specific static methods.

#### Extends

- `Error`

#### Constructors

##### Constructor

```ts
new ApiError(
   statusCode, 
   code, 
   message, 
   details?
): ApiError;
```

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `statusCode` | `number` |
| `code` | `string` |
| `message` | `string` |
| `details?` | `Record`\<`string`, `unknown`\> |

###### Returns

[`ApiError`](#apierror)

###### Overrides

`Error.constructor`

#### Properties

##### code

```ts
code: string;
```

##### details?

```ts
details?: Record<string, unknown>;
```

##### statusCode

```ts
statusCode: number;
```

#### Methods

##### badRequest()

```ts
static badRequest(message, details?): ApiError;
```

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `message` | `string` |
| `details?` | `Record`\<`string`, `unknown`\> |

###### Returns

[`ApiError`](#apierror)

##### conflict()

```ts
static conflict(message): ApiError;
```

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `message` | `string` |

###### Returns

[`ApiError`](#apierror)

##### forbidden()

```ts
static forbidden(message?): ApiError;
```

###### Parameters

| Parameter | Type | Default value |
| ------ | ------ | ------ |
| `message?` | `string` | `'Forbidden'` |

###### Returns

[`ApiError`](#apierror)

##### internal()

```ts
static internal(message?): ApiError;
```

###### Parameters

| Parameter | Type | Default value |
| ------ | ------ | ------ |
| `message?` | `string` | `'Internal server error'` |

###### Returns

[`ApiError`](#apierror)

##### notFound()

```ts
static notFound(message?): ApiError;
```

###### Parameters

| Parameter | Type | Default value |
| ------ | ------ | ------ |
| `message?` | `string` | `'Not found'` |

###### Returns

[`ApiError`](#apierror)

##### quotaExceeded()

```ts
static quotaExceeded(message?): ApiError;
```

###### Parameters

| Parameter | Type | Default value |
| ------ | ------ | ------ |
| `message?` | `string` | `'Quota exceeded'` |

###### Returns

[`ApiError`](#apierror)

##### unauthorized()

```ts
static unauthorized(message?): ApiError;
```

###### Parameters

| Parameter | Type | Default value |
| ------ | ------ | ------ |
| `message?` | `string` | `'Unauthorized'` |

###### Returns

[`ApiError`](#apierror)

## Interfaces

### ApiErrorResponse

Standard API error response shape

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-error"></a> `error` | `object` |
| `error.code` | `string` |
| `error.details?` | `Record`\<`string`, `unknown`\> |
| `error.message` | `string` |

***

### AuthMiddlewareOptions

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

#### Properties

| Property | Type | Description |
| ------ | ------ | ------ |
| <a id="property-apikeyschema"></a> `apiKeySchema` | `ZodType`\<`string`\> | Zod schema to validate the API key format |
| <a id="property-lookuptenant"></a> `lookupTenant` | (`c`, `apiKey`) => `Promise`\<`T` \| `null`\> | Callback to look up a tenant by API key. Return null if not found. |

***

### BaseEnv

Environment values every Brain service reads from Hono's `c.env`:
`createErrorHandler` reads `ENVIRONMENT`, `createAdminAuthMiddleware`
reads `ADMIN_API_KEY`. Extend it with your own bindings.

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-admin_api_key"></a> `ADMIN_API_KEY?` | `string` |
| <a id="property-environment"></a> `ENVIRONMENT` | `"production"` \| `"development"` \| `"staging"` |

***

### BaseTenant

Base tenant: each Brain service extends it with its own fields, such as quotas

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-apikeyhash"></a> `apiKeyHash` | `string` |
| <a id="property-createdat"></a> `createdAt` | `number` |
| <a id="property-id"></a> `id` | `string` |
| <a id="property-name"></a> `name` | `string` |
| <a id="property-updatedat"></a> `updatedAt` | `number` |

***

### BaseTenantContext

Tenant context attached to authenticated requests

#### Extended by

- [`BaseVariables`](#basevariables)

#### Type Parameters

| Type Parameter | Default type |
| ------ | ------ |
| <a id="type-parameter-t-1"></a> `T` | [`BaseTenant`](#basetenant) |

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-tenant"></a> `tenant` | `T` |

***

### BaseUser

Base user: services extend it with their own fields (roles, permissions)

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-createdat-1"></a> `createdAt` | `number` |
| <a id="property-email"></a> `email` | `string` |
| <a id="property-id-1"></a> `id` | `string` |
| <a id="property-updatedat-1"></a> `updatedAt` | `number` |

***

### BaseUserContext

User context attached to authenticated user requests

#### Type Parameters

| Type Parameter | Default type |
| ------ | ------ |
| <a id="type-parameter-u"></a> `U` | [`BaseUser`](#baseuser) |

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-user"></a> `user` | `U` |

***

### BaseVariables

Base Hono variables (tenant + requestId)

#### Extends

- [`BaseTenantContext`](#basetenantcontext)\<`T`\>

#### Type Parameters

| Type Parameter | Default type |
| ------ | ------ |
| <a id="type-parameter-t-2"></a> `T` | [`BaseTenant`](#basetenant) |

#### Properties

| Property | Type | Inherited from |
| ------ | ------ | ------ |
| <a id="property-requestid"></a> `requestId` | `string` | - |
| <a id="property-tenant-1"></a> `tenant` | `T` | [`BaseTenantContext`](#basetenantcontext).[`tenant`](#property-tenant) |

***

### BaseWorkspace

Base workspace: each Brain service extends it with its own fields, such as quotas

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-id-2"></a> `id` | `string` |
| <a id="property-metadata"></a> `metadata` | `Record`\<`string`, `unknown`\> \| `null` |
| <a id="property-name-1"></a> `name` | `string` |
| <a id="property-slug"></a> `slug` | `string` |
| <a id="property-tenantid"></a> `tenantId` | `string` |

***

### UserAuthMiddlewareOptions

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-u-1"></a> `U` |

#### Properties

| Property | Type | Description |
| ------ | ------ | ------ |
| <a id="property-contextkey"></a> `contextKey?` | `string` | Hono context key to store the user on. Default: 'user'. |
| <a id="property-cookiename"></a> `cookieName?` | `string` | Cookie name to read the token from. Required when tokenSource is 'cookie'. |
| <a id="property-tokensource"></a> `tokenSource?` | `"bearer"` \| `"cookie"` | How to extract the token: 'bearer' (Authorization header) or 'cookie'. Default: 'bearer'. |
| <a id="property-verifytoken"></a> `verifyToken` | (`c`, `token`) => `Promise`\<`U` \| `null`\> | Callback to verify/decode the token and return a user. Return null if invalid. |

## Type Aliases

### BaseAppEnv

```ts
type BaseAppEnv<B, V> = object;
```

Base Hono environment type, generic over Bindings and Variables

#### Type Parameters

| Type Parameter | Default type |
| ------ | ------ |
| <a id="type-parameter-b"></a> `B` *extends* [`BaseEnv`](#baseenv) | [`BaseEnv`](#baseenv) |
| <a id="type-parameter-v"></a> `V` *extends* [`BaseVariables`](#basevariables) | [`BaseVariables`](#basevariables) |

#### Properties

##### Bindings

```ts
Bindings: B;
```

##### Variables

```ts
Variables: V;
```

## Variables

### API\_KEY\_PREFIX\_LIVE

```ts
const API_KEY_PREFIX_LIVE: "sk_live_" = 'sk_live_';
```

API key prefixes

***

### API\_KEY\_PREFIX\_TEST

```ts
const API_KEY_PREFIX_TEST: "sk_test_" = 'sk_test_';
```

***

### apiKeySchema

```ts
const apiKeySchema: ZodString;
```

API key validation

***

### cursorSchema

```ts
const cursorSchema: ZodOptional<ZodString>;
```

Pagination cursor (base64 encoded)

***

### RETRY\_CONFIG

```ts
const RETRY_CONFIG: object;
```

Retry configuration (shared between server and SDK)

#### Type Declaration

| Name | Type | Default value |
| ------ | ------ | ------ |
| <a id="property-backoffmultiplier"></a> `backoffMultiplier` | `2` | `2` |
| <a id="property-initialdelayms"></a> `initialDelayMs` | `1000` | `1000` |
| <a id="property-maxattempts"></a> `maxAttempts` | `3` | `3` |
| <a id="property-maxdelayms"></a> `maxDelayMs` | `10000` | `10000` |

***

### uuidSchema

```ts
const uuidSchema: ZodString;
```

UUID validation helper

***

### workspaceSlugSchema

```ts
const workspaceSlugSchema: ZodString;
```

Workspace slug validation

## Functions

### createAdminAuthMiddleware()

```ts
function createAdminAuthMiddleware(): (c, next) => Promise<void>;
```

Create an admin auth middleware.
Compares Bearer token against ADMIN_API_KEY using constant-time comparison.

#### Returns

(`c`, `next`) => `Promise`\<`void`\>

***

### createAuthMiddleware()

```ts
function createAuthMiddleware<T>(options): (c, next) => Promise<void>;
```

Create a tenant auth middleware.
Extracts Bearer token, validates format, looks up tenant, and sets it on context.

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-3"></a> `T` |

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `options` | [`AuthMiddlewareOptions`](#authmiddlewareoptions)\<`T`\> |

#### Returns

(`c`, `next`) => `Promise`\<`void`\>

***

### createErrorHandler()

```ts
function createErrorHandler<E>(): (err, c) => 
  | JSONRespondReturn<{
  error: {
     code: string;
     details: {
        errors: object[];
     };
     message: string;
  };
}, 400>
  | JSONRespondReturn<{
  error: {
     code: string;
     details?: Record<string, unknown>;
     message: string;
  };
}, 400 | 401 | 403 | 404 | 409 | 429 | 500>
  | JSONRespondReturn<{
  error: {
     code: string;
     message: string;
  };
}, 500>;
```

Create a typed error handler for Hono.
Generic over the app's environment type.

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-e"></a> `E` *extends* `object` |

#### Returns

(`err`, `c`) => 
  \| `JSONRespondReturn`\<\{
  `error`: \{
     `code`: `string`;
     `details`: \{
        `errors`: `object`[];
     \};
     `message`: `string`;
  \};
\}, `400`\>
  \| `JSONRespondReturn`\<\{
  `error`: \{
     `code`: `string`;
     `details?`: `Record`\<`string`, `unknown`\>;
     `message`: `string`;
  \};
\}, `400` \| `401` \| `403` \| `404` \| `409` \| `429` \| `500`\>
  \| `JSONRespondReturn`\<\{
  `error`: \{
     `code`: `string`;
     `message`: `string`;
  \};
\}, `500`\>

***

### createUserAuthMiddleware()

```ts
function createUserAuthMiddleware<U>(options): (c, next) => Promise<void>;
```

Create a user auth middleware.
Extracts token from Bearer header or cookie, verifies via callback, and sets user on context.

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-u-2"></a> `U` |

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `options` | [`UserAuthMiddlewareOptions`](#userauthmiddlewareoptions)\<`U`\> |

#### Returns

(`c`, `next`) => `Promise`\<`void`\>

***

### generateApiKey()

```ts
function generateApiKey(): string;
```

Generate a new API key
Format: sk_live_{base64url random}

#### Returns

`string`

***

### generateId()

```ts
function generateId(): string;
```

Generate a random UUID

#### Returns

`string`

***

### hashApiKey()

```ts
function hashApiKey(apiKey): Promise<string>;
```

Hash an API key using SHA-256

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `apiKey` | `string` |

#### Returns

`Promise`\<`string`\>

***

### timingSafeEqual()

```ts
function timingSafeEqual(a, b): boolean;
```

Timing-safe string comparison to prevent timing attacks

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `a` | `string` |
| `b` | `string` |

#### Returns

`boolean`

***

### verifyApiKey()

```ts
function verifyApiKey(apiKey, hash): Promise<boolean>;
```

Verify an API key against a stored hash

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `apiKey` | `string` |
| `hash` | `string` |

#### Returns

`Promise`\<`boolean`\>
