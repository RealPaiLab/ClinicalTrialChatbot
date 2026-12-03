import { Hono } from 'hono';
import { authRoutes, healthRoutes } from '#routes';
import type { Auth } from '#types';

export function createApp(auth: Auth): Hono {
  return new Hono().route('/', healthRoutes).route('/', authRoutes(auth));
}
