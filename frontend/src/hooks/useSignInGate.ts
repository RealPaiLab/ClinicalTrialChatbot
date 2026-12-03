import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ANONYMOUS_CHOICE_TTL_MS, LOGIN_PATH } from '@/constants/auth';
import { fetchSession, signInAnonymously, useSession } from '@/services/auth';
import { useAppStore } from '@/store/appStore';

type Send = (text: string, contextTrialRefs?: string[]) => void;

interface HeldMessage {
  text: string;
  contextTrialRefs: string[];
}

interface SignInGate {
  send: Send;
  prompt: {
    open: boolean;
    onSignIn: () => void;
    onContinueAnonymously: () => void;
  };
}

/** Every chat needs a session: a signed-in one, or an anonymous one the visitor chose. */
export function useSignInGate(send: Send): SignInGate {
  const navigate = useNavigate();
  const { data: cachedSession } = useSession();
  const anonymousChosenAt = useAppStore((state) => state.anonymousChosenAt);
  const chooseAnonymous = useAppStore((state) => state.chooseAnonymous);
  const setPendingMessage = useAppStore((state) => state.setPendingMessage);
  const [held, setHeld] = useState<HeldMessage | null>(null);

  const sendAnonymously = async ({ text, contextTrialRefs }: HeldMessage, hasSession: boolean) => {
    if (!hasSession) await signInAnonymously().catch(() => undefined);
    send(text, contextTrialRefs);
  };

  const gate = async (message: HeldMessage) => {
    const session = cachedSession ?? (await fetchSession());
    const anonymousStillChosen =
      anonymousChosenAt !== null && Date.now() - anonymousChosenAt < ANONYMOUS_CHOICE_TTL_MS;
    if (session && !session.user.isAnonymous) {
      send(message.text, message.contextTrialRefs);
    } else if (anonymousStillChosen) {
      await sendAnonymously(message, session !== null);
    } else {
      setHeld(message);
    }
  };

  return {
    send: (text, contextTrialRefs = []) => void gate({ text, contextTrialRefs }),
    prompt: {
      open: held !== null,
      onSignIn: () => {
        setPendingMessage(held?.text ?? null);
        setHeld(null);
        navigate(LOGIN_PATH);
      },
      onContinueAnonymously: () => {
        chooseAnonymous();
        setHeld(null);
        if (held) void sendAnonymously(held, cachedSession !== null);
      },
    },
  };
}
