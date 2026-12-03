import type { authClient } from '@/services/auth';

/** A Better Auth session as the client sees it, including the anonymous plugin's fields. */
export type AuthSession = typeof authClient.$Infer.Session;

export interface AuthFailure {
  code?: string;
  status: number;
}

export interface SignUpParams {
  name: string;
  email: string;
  password: string;
}
