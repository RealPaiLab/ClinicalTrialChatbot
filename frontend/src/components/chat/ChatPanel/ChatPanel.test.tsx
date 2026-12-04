import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import ChatPanel from './ChatPanel';
import { renderWithClient } from '@/test/render';
import { SELECTED_TRIALS_PROMPT, StreamEventType } from '@/constants/chat';
import { apiFetch, apiGet } from '@/services/api';
import { streamChat } from '@/services/chat';
import { useAppStore } from '@/store/appStore';
import type { ConversationDetail } from '@/types/conversation';
import type { StreamEvent } from '@/types/trial';
import { mockTrials } from '@/test/fixtures/trials';

vi.mock('@/services/chat', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/services/chat')>()),
  streamChat: vi.fn(),
}));

const auth = vi.hoisted(() => ({
  session: null as { user: { id: string; isAnonymous?: boolean } } | null,
}));

vi.mock('@/services/auth', () => ({
  useSession: () => ({ data: auth.session, isPending: false }),
  fetchSession: async () => null,
  signInAnonymously: async () => undefined,
}));

vi.mock('@/services/api', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/services/api')>()),
  apiGet: vi.fn(),
  apiFetch: vi.fn(),
}));

const REPLY = 'I found a trial that may fit. [CTC-4267848A] is recruiting in Toronto.';

async function* streamWithTrials(): AsyncGenerator<StreamEvent> {
  yield {
    type: StreamEventType.AgentResponse,
    data: { message: 'I found a trial', usedTrialRefs: [], followUpQuestions: [] },
  };
  yield {
    type: StreamEventType.ChatResult,
    data: {
      message: REPLY,
      trials: [mockTrials[0]],
      followUpQuestions: ['What are the eligibility requirements?'],
      observationId: '',
    },
  };
}

async function send(text: string) {
  await userEvent.clear(screen.getByRole('textbox'));
  await userEvent.type(screen.getByRole('textbox'), text);
  await userEvent.click(screen.getByRole('button', { name: /submit/i }));
}

const sentMessages = () => vi.mocked(streamChat).mock.calls.map(([params]) => params.message);

const STORED_ID = '7f1c2a9e-0000-4000-8000-000000000001';

const storedConversation: ConversationDetail = {
  id: STORED_ID,
  title: 'Breast cancer near Toronto',
  turns: [
    {
      userMessage: 'breast cancer trials',
      reply: {
        message: REPLY,
        usedTrialRefs: ['CTC-4267848A'],
        followUpQuestions: ['Are you near Toronto?'],
      },
    },
    {
      userMessage: `side effects?\n\n${SELECTED_TRIALS_PROMPT}CTC-4267848A`,
      reply: {
        message: 'Common side effects are fatigue.',
        usedTrialRefs: [],
        followUpQuestions: [],
      },
    },
  ],
  trials: [mockTrials[0]],
};

function stubConversationsApi() {
  vi.mocked(apiGet).mockImplementation(async (path: string) =>
    path === '/conversations'
      ? [{ id: STORED_ID, title: storedConversation.title, updatedAt: '2026-12-01T10:00:00Z' }]
      : storedConversation
  );
}

async function openStored() {
  await userEvent.click(screen.getByRole('button', { name: /past conversations/i }));
  await userEvent.click(
    await screen.findByRole('button', { name: /^breast cancer near toronto/i })
  );
}

beforeEach(() => {
  vi.mocked(streamChat).mockReset().mockImplementation(streamWithTrials);
  vi.mocked(apiGet).mockReset();
  vi.mocked(apiFetch)
    .mockReset()
    .mockResolvedValue(new Response(null, { status: 204 }));
  auth.session = null;
  useAppStore.setState({ anonymousChosenAt: Date.now() });
});

describe('ChatPanel history', () => {
  it('offers past conversations only to signed-in users', () => {
    auth.session = { user: { id: 'guest', isAnonymous: true } };
    renderWithClient(<ChatPanel onCitationClick={vi.fn()} />);
    expect(screen.queryByRole('button', { name: /past conversations/i })).not.toBeInTheDocument();
  });

  it('reopens a stored conversation and continues it under the same id', async () => {
    auth.session = { user: { id: 'alice' } };
    stubConversationsApi();
    renderWithClient(<ChatPanel onCitationClick={vi.fn()} />);

    await openStored();

    expect(await screen.findByText('side effects?')).toBeInTheDocument();
    expect(screen.queryByText(new RegExp(SELECTED_TRIALS_PROMPT))).not.toBeInTheDocument();
    expect(useAppStore.getState().trials).toEqual([mockTrials[0]]);
    expect(useAppStore.getState().conversationTitle).toBe('Breast cancer near Toronto');

    await send('any near Ottawa?');
    expect(vi.mocked(streamChat).mock.calls[0][0].sessionId).toBe(STORED_ID);
  });

  it('starts afresh when the open conversation is deleted', async () => {
    auth.session = { user: { id: 'alice' } };
    stubConversationsApi();
    renderWithClient(<ChatPanel onCitationClick={vi.fn()} />);
    await openStored();
    await screen.findByText('side effects?');

    await userEvent.click(screen.getByRole('button', { name: /past conversations/i }));
    await userEvent.click(await screen.findByRole('button', { name: /delete conversation/i }));
    await userEvent.click(screen.getByRole('button', { name: /^delete$/i }));

    await waitFor(() => expect(useAppStore.getState().trials).toEqual([]));
    expect(vi.mocked(apiFetch)).toHaveBeenCalledWith(`/conversations/${STORED_ID}`, {
      method: 'DELETE',
    });
    expect(screen.queryByText('side effects?')).not.toBeInTheDocument();
  });
});

describe('ChatPanel', () => {
  it('streams a reply, puts its trials on the map, and offers follow-up chips', async () => {
    renderWithClient(<ChatPanel onCitationClick={vi.fn()} />);
    expect(screen.getByText(/how can i help/i)).toBeInTheDocument();

    await send('breast cancer trials in Toronto');

    expect(await screen.findByRole('button', { name: /show .+ on the map/i })).toBeInTheDocument();
    expect(useAppStore.getState().trials).toEqual([mockTrials[0]]);
    expect(screen.getByRole('button', { name: /eligibility requirements/i })).toBeInTheDocument();
  });

  it('clears the conversation and the map on new conversation', async () => {
    renderWithClient(<ChatPanel onCitationClick={vi.fn()} />);
    await send('hello');
    await screen.findByRole('button', { name: /show .+ on the map/i });

    await userEvent.click(screen.getByRole('button', { name: /new conversation/i }));

    expect(screen.getByText(/how can i help/i)).toBeInTheDocument();
    expect(useAppStore.getState().trials).toEqual([]);
  });

  it('sends the added trials with every message and shows them under it', async () => {
    useAppStore.setState({ trials: [mockTrials[0]], contextTrialRefs: ['CTC-4267848A'] });
    renderWithClient(<ChatPanel onCitationClick={vi.fn()} />, { trials: [mockTrials[0]] });

    await send('what are the side effects?');
    await waitFor(() => expect(screen.getByRole('textbox')).toBeEnabled());
    await send('how long does it last?');

    await waitFor(() => expect(streamChat).toHaveBeenCalledTimes(2));
    const [first, second] = sentMessages();
    expect(first).toContain('what are the side effects?');
    expect(first).toContain('CTC-4267848A');
    expect(second).toContain('how long does it last?');
    expect(second).toContain('CTC-4267848A');
    for (const text of ['what are the side effects?', 'how long does it last?']) {
      const userMessage = (await screen.findByText(text)).closest('.is-user') as HTMLElement;
      expect(
        within(userMessage).getByRole('button', { name: /show .+ on the map/i })
      ).toBeVisible();
    }
  });

  it('drops a removed trial from the next message and from the map', async () => {
    useAppStore.getState().openTrial(mockTrials[1]);
    renderWithClient(<ChatPanel onCitationClick={vi.fn()} />);

    await userEvent.click(screen.getByRole('button', { name: /remove .+ from context/i }));
    expect(useAppStore.getState().trials).toEqual([]);

    await send('anything else?');
    await waitFor(() => expect(streamChat).toHaveBeenCalledTimes(1));
    expect(sentMessages()[0]).not.toContain(mockTrials[1].trialRef);
  });
});
