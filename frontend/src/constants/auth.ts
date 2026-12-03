export const LOGIN_PATH = '/login';

/** How long "Continue anonymously" keeps the sign-in prompt away. */
export const ANONYMOUS_CHOICE_TTL_MS = 24 * 60 * 60 * 1000;

/** Mirrors `minPasswordLength` in auth/src/auth.ts. */
export const PASSWORD_MIN_LENGTH = 10;

export const AUTH_MODE = {
  signIn: 'signIn',
  signUp: 'signUp',
} as const;

export type AuthMode = (typeof AUTH_MODE)[keyof typeof AUTH_MODE];

export const AUTH_ERROR_KEY = {
  invalidCredentials: 'auth.errors.invalidCredentials',
  emailTaken: 'auth.errors.emailTaken',
  invalidEmail: 'auth.errors.invalidEmail',
  passwordTooShort: 'auth.errors.passwordTooShort',
  passwordTooLong: 'auth.errors.passwordTooLong',
  tooManyAttempts: 'auth.errors.tooManyAttempts',
  generic: 'auth.errors.generic',
} as const;

export type AuthErrorKey = (typeof AUTH_ERROR_KEY)[keyof typeof AUTH_ERROR_KEY];

/** Better Auth error codes mapped to translated messages. */
export const AUTH_ERROR_KEY_BY_CODE: Record<string, AuthErrorKey> = {
  INVALID_EMAIL_OR_PASSWORD: AUTH_ERROR_KEY.invalidCredentials,
  USER_ALREADY_EXISTS: AUTH_ERROR_KEY.emailTaken,
  USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: AUTH_ERROR_KEY.emailTaken,
  INVALID_EMAIL: AUTH_ERROR_KEY.invalidEmail,
  PASSWORD_TOO_SHORT: AUTH_ERROR_KEY.passwordTooShort,
  PASSWORD_TOO_LONG: AUTH_ERROR_KEY.passwordTooLong,
};
