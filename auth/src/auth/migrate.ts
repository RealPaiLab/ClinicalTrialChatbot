import { getMigrations } from 'better-auth/db/migration';
import type { Auth } from '#types';

/** Creates or extends Better Auth's tables to match the current config. */
export async function migrate(auth: Auth): Promise<void> {
  const { runMigrations } = await getMigrations(auth.options);
  await runMigrations();
}
