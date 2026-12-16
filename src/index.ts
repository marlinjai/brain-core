/**
 * Server entry: Hono authentication middlewares, API key crypto, ApiError and the error handler, base types and Zod schemas.
 *
 * @packageDocumentation
 * @module brain-core
 */
// Errors
export { ApiError, createErrorHandler } from './errors';

// Crypto
export { generateApiKey, hashApiKey, verifyApiKey, timingSafeEqual, generateId } from './crypto';

// Auth
export { createAuthMiddleware, createAdminAuthMiddleware, createUserAuthMiddleware } from './auth';
export type { AuthMiddlewareOptions, UserAuthMiddlewareOptions } from './auth';

// Types
export type {
  BaseTenant,
  BaseWorkspace,
  BaseTenantContext,
  BaseVariables,
  BaseEnv,
  BaseAppEnv,
  BaseUser,
  BaseUserContext,
  ApiErrorResponse,
} from './types';

// Constants
export { API_KEY_PREFIX_LIVE, API_KEY_PREFIX_TEST, RETRY_CONFIG } from './constants';

// Schemas
export { uuidSchema, apiKeySchema, cursorSchema, workspaceSlugSchema } from './schemas';
