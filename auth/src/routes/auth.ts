import { Hono } from 'hono';
import { AUTH_BASE_PATH } from '#constants';
import type { Auth } from '#types';

export function authRoutes(auth: Auth): Hono {
  return new Hono().on(['GET', 'POST'], `${AUTH_BASE_PATH}/*`, (c) => auth.handler(c.req.raw));
}
