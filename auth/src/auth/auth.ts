import { betterAuth } from 'better-auth';
import { anonymous } from 'better-auth/plugins/anonymous';
import { PostgresDialect } from 'kysely';
import type { Pool } from 'pg';
import {
  APP_NAME,
  AUTH_BASE_PATH,
  AUTH_SCHEMA,
  CLIENT_IP_HEADER,
  MIN_PASSWORD_LENGTH,
} from '#constants';
import type { Settings } from '#types';

export function createAuth(settings: Settings, pool: Pool) {
  return betterAuth({
    appName: APP_NAME,
    baseURL: settings.baseUrl,
    basePath: AUTH_BASE_PATH,
    secret: settings.secret,
    trustedOrigins: settings.trustedOrigins,
    database: {
      dialect: new PostgresDialect({ pool }),
      type: 'postgres',
      schemaName: AUTH_SCHEMA,
    },
    emailAndPassword: {
      enabled: true,
      minPasswordLength: MIN_PASSWORD_LENGTH,
    },
    plugins: [anonymous()],
    rateLimit: {
      enabled: settings.isProduction,
    },
    advanced: {
      ipAddress: {
        ipAddressHeaders: [CLIENT_IP_HEADER],
      },
    },
  });
}
