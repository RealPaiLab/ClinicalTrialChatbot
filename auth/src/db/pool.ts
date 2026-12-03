import { Pool } from 'pg';
import type { Settings } from '#types';

export function createPool(settings: Settings): Pool {
  return new Pool({ connectionString: settings.databaseUrl });
}
