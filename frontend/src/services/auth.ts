import { anonymousClient } from 'better-auth/client/plugins';
import { createAuthClient } from 'better-auth/react';
import type { AuthFailure, AuthSession, SignUpParams } from '@/types/auth';

/** Same-origin Better Auth client: nginx (or the Vite proxy) routes /api/auth to the auth service. */
export const authClient = createAuthClient({ plugins: [anonymousClient()] });

export class AuthError extends Error {
  readonly code?: string;
  readonly status: number;

  constructor({ code, status }: AuthFailure) {
    super(code ?? `auth request failed (${status})`);
    this.code = code;
    this.status = status;
  }
}

export async function signInWithEmail(email: string, password: string): Promise<void> {
  const { error } = await authClient.signIn.email({ email, password });
  if (error) throw new AuthError(error);
}

export async function signUpWithEmail({ name, email, password }: SignUpParams): Promise<void> {
  const { error } = await authClient.signUp.email({ name, email, password });
  if (error) throw new AuthError(error);
}

export async function signOut(): Promise<void> {
  await authClient.signOut();
}

/** The current session straight from the server, for decisions made before the hook resolves. */
export async function fetchSession(): Promise<AuthSession | null> {
  const { data } = await authClient.getSession();
  return data;
}

/** Gives the visitor an anonymous account, so every chat belongs to some user. */
export async function signInAnonymously(): Promise<void> {
  const { error } = await authClient.signIn.anonymous();
  if (error) throw new AuthError(error);
}
export const useSession = authClient.useSession;
