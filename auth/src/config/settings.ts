import { z } from 'zod';
import { ENVIRONMENTS } from '#constants';
import type { Settings } from '#types';

const commaSeparated = z
  .string()
  .default('')
  .transform((value) =>
    value
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean)
  );

export const settingsSchema = z
  .object({
    ENVIRONMENT: z.enum(ENVIRONMENTS).default('development'),
    PORT: z.coerce.number().int().positive().default(3001),
    BETTER_AUTH_URL: z.url(),
    BETTER_AUTH_SECRET: z.string().min(32),
    TRUSTED_ORIGINS: commaSeparated,
    POSTGRES_USER: z.string().min(1).default('ctc'),
    POSTGRES_PASSWORD: z.string().min(1),
    POSTGRES_HOST: z.string().min(1).default('localhost'),
    POSTGRES_PORT: z.coerce.number().int().positive().default(5432),
    POSTGRES_DB: z.string().min(1).default('ctc_db'),
  })
  .transform((env) => ({
    environment: env.ENVIRONMENT,
    isProduction: env.ENVIRONMENT === 'production',
    port: env.PORT,
    baseUrl: env.BETTER_AUTH_URL,
    secret: env.BETTER_AUTH_SECRET,
    trustedOrigins: env.TRUSTED_ORIGINS,
    databaseUrl: `postgresql://${encodeURIComponent(env.POSTGRES_USER)}:${encodeURIComponent(env.POSTGRES_PASSWORD)}@${env.POSTGRES_HOST}:${env.POSTGRES_PORT}/${env.POSTGRES_DB}`,
  }));

/** Parses the environment once, failing fast with every invalid variable named. */
export function loadSettings(source: Record<string, string | undefined>): Settings {
  const parsed = settingsSchema.safeParse(source);
  if (!parsed.success) throw new Error(`Invalid auth settings:\n${z.prettifyError(parsed.error)}`);
  return parsed.data;
}
