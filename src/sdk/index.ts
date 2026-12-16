/**
 * Client entry for SDKs: error classes, retry configuration and request defaults. Needs neither Hono nor Zod.
 *
 * @packageDocumentation
 * @module brain-core-sdk
 */
export {
  BrainSdkError,
  AuthenticationError,
  NotFoundError,
  ValidationError,
  QuotaExceededError,
  NetworkError,
  ConflictError,
} from './errors';

export { RETRY_CONFIG, DEFAULT_TIMEOUT, DEFAULT_MAX_RETRIES } from './constants';
