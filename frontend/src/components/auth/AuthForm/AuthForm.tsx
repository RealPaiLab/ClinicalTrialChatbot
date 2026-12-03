import { useId, type SubmitEvent } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import {
  AUTH_ERROR_KEY,
  AUTH_ERROR_KEY_BY_CODE,
  AUTH_MODE,
  PASSWORD_MIN_LENGTH,
  type AuthErrorKey,
  type AuthMode,
} from '@/constants/auth';
import { AuthError, signInWithEmail, signUpWithEmail } from '@/services/auth';

interface AuthFormProps {
  mode: AuthMode;
  onSuccess: () => void;
}

const TOO_MANY_REQUESTS = 429;

function errorKey(error: Error): AuthErrorKey {
  if (!(error instanceof AuthError)) return AUTH_ERROR_KEY.generic;
  if (error.status === TOO_MANY_REQUESTS) return AUTH_ERROR_KEY.tooManyAttempts;
  return (error.code && AUTH_ERROR_KEY_BY_CODE[error.code]) || AUTH_ERROR_KEY.generic;
}

function field(form: FormData, name: string): string {
  return String(form.get(name) ?? '').trim();
}

function AuthForm({ mode, onSuccess }: AuthFormProps) {
  const { t } = useTranslation();
  const id = useId();
  const signUp = mode === AUTH_MODE.signUp;
  const submit = useMutation({
    mutationFn: (form: FormData) =>
      signUp
        ? signUpWithEmail({
            name: field(form, 'name'),
            email: field(form, 'email'),
            password: String(form.get('password') ?? ''),
          })
        : signInWithEmail(field(form, 'email'), String(form.get('password') ?? '')),
    onSuccess,
  });

  const onSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    submit.mutate(new FormData(event.currentTarget));
  };

  const invalid = submit.error !== null;

  return (
    <form onSubmit={onSubmit}>
      <FieldGroup className="gap-4">
        {signUp && (
          <Field>
            <FieldLabel htmlFor={`${id}-name`}>{t('auth.name')}</FieldLabel>
            <Input id={`${id}-name`} name="name" autoComplete="name" required />
          </Field>
        )}
        <Field data-invalid={invalid || undefined}>
          <FieldLabel htmlFor={`${id}-email`}>{t('auth.email')}</FieldLabel>
          <Input
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            aria-invalid={invalid || undefined}
            required
          />
        </Field>
        <Field data-invalid={invalid || undefined}>
          <FieldLabel htmlFor={`${id}-password`}>{t('auth.password')}</FieldLabel>
          <Input
            id={`${id}-password`}
            name="password"
            type="password"
            autoComplete={signUp ? 'new-password' : 'current-password'}
            minLength={signUp ? PASSWORD_MIN_LENGTH : undefined}
            aria-invalid={invalid || undefined}
            required
          />
          {signUp && (
            <FieldDescription>
              {t('auth.passwordHint', { min: PASSWORD_MIN_LENGTH })}
            </FieldDescription>
          )}
          {submit.error && <FieldError>{t(errorKey(submit.error))}</FieldError>}
        </Field>
        <Field>
          <Button type="submit" disabled={submit.isPending}>
            {signUp ? t('auth.createAccount') : t('auth.signIn')}
          </Button>
        </Field>
      </FieldGroup>
    </form>
  );
}

export default AuthForm;
