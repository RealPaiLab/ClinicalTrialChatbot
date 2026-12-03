export const APP_NAME = 'Camille';

export const ENVIRONMENTS = ['development', 'staging', 'production'] as const;

/** Mounted under the same path by nginx and the Vite proxy, so the frontend needs no URL. */
export const AUTH_BASE_PATH = '/api/auth';

/** Postgres schema holding Better Auth's tables, away from Alembic and the ingestion pipeline. */
export const AUTH_SCHEMA = 'auth';

/** Mirrored by PASSWORD_MIN_LENGTH in frontend/src/constants/auth.ts. */
export const MIN_PASSWORD_LENGTH = 10;

/** Set by nginx; x-forwarded-for is never trusted. */
export const CLIENT_IP_HEADER = 'x-real-ip';
