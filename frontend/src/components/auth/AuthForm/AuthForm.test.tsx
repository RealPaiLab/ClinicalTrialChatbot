import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import AuthForm from './AuthForm';
import { AUTH_MODE } from '@/constants/auth';
import { AuthError, signInWithEmail, signUpWithEmail } from '@/services/auth';
import { renderWithClient } from '@/test/render';

vi.mock('@/services/auth', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/services/auth')>()),
  signInWithEmail: vi.fn(),
  signUpWithEmail: vi.fn(),
}));

beforeEach(() => {
  vi.mocked(signInWithEmail).mockReset();
  vi.mocked(signUpWithEmail).mockReset();
});

describe('AuthForm', () => {
  it('shows a translated message for wrong credentials and stays open', async () => {
    vi.mocked(signInWithEmail).mockRejectedValue(
      new AuthError({ code: 'INVALID_EMAIL_OR_PASSWORD', status: 401 })
    );
    const onSuccess = vi.fn();
    renderWithClient(<AuthForm mode={AUTH_MODE.signIn} onSuccess={onSuccess} />);

    await userEvent.type(screen.getByLabelText('Email'), 'pat@example.com');
    await userEvent.type(screen.getByLabelText('Password'), 'wrong-password');
    await userEvent.click(screen.getByRole('button', { name: 'Sign in' }));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'The email or password is incorrect.'
    );
    expect(signInWithEmail).toHaveBeenCalledWith('pat@example.com', 'wrong-password');
    expect(onSuccess).not.toHaveBeenCalled();
  });

  it('creates the account with trimmed name and email, then closes', async () => {
    vi.mocked(signUpWithEmail).mockResolvedValue();
    const onSuccess = vi.fn();
    renderWithClient(<AuthForm mode={AUTH_MODE.signUp} onSuccess={onSuccess} />);

    await userEvent.type(screen.getByLabelText('Name'), '  Pat Lee ');
    await userEvent.type(screen.getByLabelText('Email'), ' pat@example.com ');
    await userEvent.type(screen.getByLabelText('Password'), 'long-enough-pw');
    await userEvent.click(screen.getByRole('button', { name: 'Create account' }));

    await vi.waitFor(() => expect(onSuccess).toHaveBeenCalled());
    expect(signUpWithEmail).toHaveBeenCalledWith({
      name: 'Pat Lee',
      email: 'pat@example.com',
      password: 'long-enough-pw',
    });
  });
});
