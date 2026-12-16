/**
 * Base tenant: each Brain service extends it with its own fields, such as quotas
 */
export interface BaseTenant {
  id: string;
  name: string;
  apiKeyHash: string;
  createdAt: number;
  updatedAt: number;
}

/**
 * Base workspace: each Brain service extends it with its own fields, such as quotas
 */
export interface BaseWorkspace {
  id: string;
  tenantId: string;
  name: string;
  slug: string;
  metadata: Record<string, unknown> | null;
}

/**
 * Tenant context attached to authenticated requests
 */
export interface BaseTenantContext<T = BaseTenant> {
  tenant: T;
}

/**
 * Base Hono variables (tenant + requestId)
 */
export interface BaseVariables<T = BaseTenant> extends BaseTenantContext<T> {
  requestId: string;
}

/**
 * Environment values every Brain service reads from Hono's `c.env`:
 * `createErrorHandler` reads `ENVIRONMENT`, `createAdminAuthMiddleware`
 * reads `ADMIN_API_KEY`. Extend it with your own bindings.
 */
export interface BaseEnv {
  ENVIRONMENT: 'development' | 'staging' | 'production';
  ADMIN_API_KEY?: string;
}

/**
 * Base Hono environment type, generic over Bindings and Variables
 */
export type BaseAppEnv<
  B extends BaseEnv = BaseEnv,
  V extends BaseVariables = BaseVariables,
> = {
  Bindings: B;
  Variables: V;
};

/**
 * Base user: services extend it with their own fields (roles, permissions)
 */
export interface BaseUser {
  id: string;
  email: string;
  createdAt: number;
  updatedAt: number;
}

/**
 * User context attached to authenticated user requests
 */
export interface BaseUserContext<U = BaseUser> {
  user: U;
}

/**
 * Standard API error response shape
 */
export interface ApiErrorResponse {
  error: {
    code: string;
    message: string;
    details?: Record<string, unknown>;
  };
}
