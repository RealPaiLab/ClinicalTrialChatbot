import type { ReactNode } from 'react';
import { act, renderHook, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useSignInGate } from './useSignInGate';
import { ANONYMOUS_CHOICE_TTL_MS, LOGIN_PATH } from '@/constants/auth';
import { fetchSession, signInAnonymously, useSession } from '@/services/auth';
import { useAppStore } from '@/store/appStore';
import type { AuthSession } from '@/types/auth';

vi.mock('@/services/auth', () => ({
  useSession: vi.fn(),
  fetchSession: vi.fn(),
  signInAnonymously: vi.fn(),
}));

type SessionState = ReturnType<typeof useSession>;
type Visitor = 'none' | 'anonymous' | 'signedIn';

function session(visitor: Visitor): AuthSession | null {
  if (visitor === 'none') return null;
  return {
    user: { id: 'user-1', isAnonymous: visitor === 'anonymous' },
    session: {},
  } as unknown as AuthSession;
}

function as(visitor: Visitor) {
  vi.mocked(useSession).mockReturnValue({
    data: session(visitor),
    isPending: false,
  } as unknown as SessionState);
  vi.mocked(fetchSession).mockResolvedValue(session(visitor));
}

function renderGate(send: (text: string, refs?: string[]) => void) {
  const locations: string[] = [];
  function Track() {
    locations.push(useLocation().pathname);
    return null;
  }
  const wrapper = ({ children }: { children: ReactNode }) => (
    <MemoryRouter initialEntries={['/']}>
      {children}
      <Routes>
        <Route path="*" element={<Track />} />
      </Routes>
    </MemoryRouter>
  );
  const { result } = renderHook(() => useSignInGate(send), { wrapper });
  return { result, locations };
}

beforeEach(() => {
  vi.mocked(signInAnonymously).mockReset().mockResolvedValue();
  useAppStore.setState({ anonymousChosenAt: null, pendingMessage: null });
});

describe('useSignInGate', () => {
  it('holds a first message, then signs the visitor in anonymously and sends it', async () => {
    as('none');
    const send = vi.fn();
    const { result } = renderGate(send);

    act(() => result.current.send('breast cancer trials', ['CTC-1']));
    await waitFor(() => expect(result.current.prompt.open).toBe(true));
    expect(send).not.toHaveBeenCalled();

    act(() => result.current.prompt.onContinueAnonymously());
    await waitFor(() => expect(send).toHaveBeenCalledWith('breast cancer trials', ['CTC-1']));
    expect(signInAnonymously).toHaveBeenCalledOnce();
    expect(result.current.prompt.open).toBe(false);
  });

  it('sends straight away within a day of choosing anonymous mode', async () => {
    as('none');
    useAppStore.setState({ anonymousChosenAt: Date.now() });
    const send = vi.fn();
    const { result } = renderGate(send);

    act(() => result.current.send('second message'));
    await waitFor(() => expect(send).toHaveBeenCalledWith('second message', []));
    expect(result.current.prompt.open).toBe(false);
  });

  it('asks again after a day, reusing the anonymous account it already has', async () => {
    as('anonymous');
    useAppStore.setState({ anonymousChosenAt: Date.now() - ANONYMOUS_CHOICE_TTL_MS - 1 });
    const send = vi.fn();
    const { result } = renderGate(send);

    act(() => result.current.send('back the next day'));
    await waitFor(() => expect(result.current.prompt.open).toBe(true));
    expect(send).not.toHaveBeenCalled();

    act(() => result.current.prompt.onContinueAnonymously());
    await waitFor(() => expect(send).toHaveBeenCalled());
    expect(signInAnonymously).not.toHaveBeenCalled();
  });

  it('keeps the message and goes to the login page when the visitor signs in', async () => {
    as('none');
    const send = vi.fn();
    const { result, locations } = renderGate(send);

    act(() => result.current.send('lung cancer near Toronto'));
    await waitFor(() => expect(result.current.prompt.open).toBe(true));
    act(() => result.current.prompt.onSignIn());

    expect(send).not.toHaveBeenCalled();
    expect(useAppStore.getState().pendingMessage).toBe('lung cancer near Toronto');
    expect(locations.at(-1)).toBe(LOGIN_PATH);
  });

  it('sends straight away for a signed-in user', async () => {
    as('signedIn');
    const send = vi.fn();
    const { result } = renderGate(send);

    act(() => result.current.send('hello'));
    await waitFor(() => expect(send).toHaveBeenCalledWith('hello', []));
    expect(signInAnonymously).not.toHaveBeenCalled();
  });
});
