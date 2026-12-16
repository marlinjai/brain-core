---
title: "@marlinjai/brain-core/sdk"
description: "Every export of @marlinjai/brain-core/sdk, generated from its source with TypeDoc"
order: 2
type: documentation
tags: [brain-core, sdk, reference, generated]
projects: [brain-core]
---

# @marlinjai/brain-core/sdk

Client entry for SDKs: error classes, retry configuration and request defaults. Needs neither Hono nor Zod.

## Classes

### AuthenticationError

Authentication error - invalid or missing API key

#### Extends

- [`BrainSdkError`](#brainsdkerror)

#### Constructors

##### Constructor

```ts
new AuthenticationError(message?): AuthenticationError;
```

###### Parameters

| Parameter | Type | Default value |
| ------ | ------ | ------ |
| `message?` | `string` | `'Authentication failed'` |

###### Returns

[`AuthenticationError`](#authenticationerror)

###### Overrides

[`BrainSdkError`](#brainsdkerror).[`constructor`](#constructor-1)

#### Properties

##### code

```ts
code: string;
```

###### Inherited from

[`BrainSdkError`](#brainsdkerror).[`code`](#code-1)

##### details?

```ts
details?: Record<string, unknown>;
```

###### Inherited from

[`BrainSdkError`](#brainsdkerror).[`details`](#details-1)

##### statusCode?

```ts
statusCode?: number;
```

###### Inherited from

[`BrainSdkError`](#brainsdkerror).[`statusCode`](#statuscode-1)

***

### BrainSdkError

Base error class for Brain SDK clients.
Service-specific SDKs extend this with domain-specific errors.

#### Extends

- `Error`

#### Extended by

- [`AuthenticationError`](#authenticationerror)
- [`NotFoundError`](#notfounderror)
- [`ValidationError`](#validationerror)
- [`QuotaExceededError`](#quotaexceedederror)
- [`NetworkError`](#networkerror)
- [`ConflictError`](#conflicterror)

#### Constructors

##### Constructor

```ts
new BrainSdkError(
   message, 
   code, 
   statusCode?, 
   details?
): BrainSdkError;
```

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `message` | `string` |
| `code` | `string` |
| `statusCode?` | `number` |
| `details?` | `Record`\<`string`, `unknown`\> |

###### Returns

[`BrainSdkError`](#brainsdkerror)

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

##### statusCode?

```ts
statusCode?: number;
```

***

### ConflictError

Conflict error - resource already exists or version mismatch

#### Extends

- [`BrainSdkError`](#brainsdkerror)

#### Constructors

##### Constructor

```ts
new ConflictError(message): ConflictError;
```

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `message` | `string` |

###### Returns

[`ConflictError`](#conflicterror)

###### Overrides

[`BrainSdkError`](#brainsdkerror).[`constructor`](#constructor-1)

#### Properties

##### code

```ts
code: string;
```

###### Inherited from

[`BrainSdkError`](#brainsdkerror).[`code`](#code-1)

##### details?

```ts
details?: Record<string, unknown>;
```

###### Inherited from

[`BrainSdkError`](#brainsdkerror).[`details`](#details-1)

##### statusCode?

```ts
statusCode?: number;
```

###### Inherited from

[`BrainSdkError`](#brainsdkerror).[`statusCode`](#statuscode-1)

***

### NetworkError

Network error - connection issues

#### Extends

- [`BrainSdkError`](#brainsdkerror)

#### Constructors

##### Constructor

```ts
new NetworkError(message?, originalError?): NetworkError;
```

###### Parameters

| Parameter | Type | Default value |
| ------ | ------ | ------ |
| `message?` | `string` | `'Network error occurred'` |
| `originalError?` | `Error` | `undefined` |

###### Returns

[`NetworkError`](#networkerror)

###### Overrides

[`BrainSdkError`](#brainsdkerror).[`constructor`](#constructor-1)

#### Properties

##### code

```ts
code: string;
```

###### Inherited from

[`BrainSdkError`](#brainsdkerror).[`code`](#code-1)

##### details?

```ts
details?: Record<string, unknown>;
```

###### Inherited from

[`BrainSdkError`](#brainsdkerror).[`details`](#details-1)

##### originalError?

```ts
originalError?: Error;
```

##### statusCode?

```ts
statusCode?: number;
```

###### Inherited from

[`BrainSdkError`](#brainsdkerror).[`statusCode`](#statuscode-1)

***

### NotFoundError

Resource not found error

#### Extends

- [`BrainSdkError`](#brainsdkerror)

#### Constructors

##### Constructor

```ts
new NotFoundError(message?): NotFoundError;
```

###### Parameters

| Parameter | Type | Default value |
| ------ | ------ | ------ |
| `message?` | `string` | `'Resource not found'` |

###### Returns

[`NotFoundError`](#notfounderror)

###### Overrides

[`BrainSdkError`](#brainsdkerror).[`constructor`](#constructor-1)

#### Properties

##### code

```ts
code: string;
```

###### Inherited from

[`BrainSdkError`](#brainsdkerror).[`code`](#code-1)

##### details?

```ts
details?: Record<string, unknown>;
```

###### Inherited from

[`BrainSdkError`](#brainsdkerror).[`details`](#details-1)

##### statusCode?

```ts
statusCode?: number;
```

###### Inherited from

[`BrainSdkError`](#brainsdkerror).[`statusCode`](#statuscode-1)

***

### QuotaExceededError

Quota exceeded error

#### Extends

- [`BrainSdkError`](#brainsdkerror)

#### Constructors

##### Constructor

```ts
new QuotaExceededError(message?): QuotaExceededError;
```

###### Parameters

| Parameter | Type | Default value |
| ------ | ------ | ------ |
| `message?` | `string` | `'Quota exceeded'` |

###### Returns

[`QuotaExceededError`](#quotaexceedederror)

###### Overrides

[`BrainSdkError`](#brainsdkerror).[`constructor`](#constructor-1)

#### Properties

##### code

```ts
code: string;
```

###### Inherited from

[`BrainSdkError`](#brainsdkerror).[`code`](#code-1)

##### details?

```ts
details?: Record<string, unknown>;
```

###### Inherited from

[`BrainSdkError`](#brainsdkerror).[`details`](#details-1)

##### statusCode?

```ts
statusCode?: number;
```

###### Inherited from

[`BrainSdkError`](#brainsdkerror).[`statusCode`](#statuscode-1)

***

### ValidationError

Validation error - request validation failed

#### Extends

- [`BrainSdkError`](#brainsdkerror)

#### Constructors

##### Constructor

```ts
new ValidationError(message, errors?): ValidationError;
```

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `message` | `string` |
| `errors?` | `object`[] |

###### Returns

[`ValidationError`](#validationerror)

###### Overrides

[`BrainSdkError`](#brainsdkerror).[`constructor`](#constructor-1)

#### Properties

##### code

```ts
code: string;
```

###### Inherited from

[`BrainSdkError`](#brainsdkerror).[`code`](#code-1)

##### details?

```ts
details?: Record<string, unknown>;
```

###### Inherited from

[`BrainSdkError`](#brainsdkerror).[`details`](#details-1)

##### errors?

```ts
errors?: object[];
```

###### message

```ts
message: string;
```

###### path

```ts
path: string;
```

##### statusCode?

```ts
statusCode?: number;
```

###### Inherited from

[`BrainSdkError`](#brainsdkerror).[`statusCode`](#statuscode-1)

## Variables

### DEFAULT\_MAX\_RETRIES

```ts
const DEFAULT_MAX_RETRIES: 3 = 3;
```

Default maximum number of retries

***

### DEFAULT\_TIMEOUT

```ts
const DEFAULT_TIMEOUT: 30000 = 30000;
```

Default request timeout in milliseconds

## References

### RETRY\_CONFIG

Re-exports [RETRY_CONFIG](/brain-core/sdk/reference/brain-core#retry_config)
