import { useCallback, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import SignInPrompt from '@/components/auth/SignInPrompt/SignInPrompt';
import ChatDisclaimer from '@/components/chat/ChatDisclaimer/ChatDisclaimer';
import ChatHeader from '@/components/chat/ChatHeader/ChatHeader';
import ChatInput from '@/components/chat/ChatInput/ChatInput';
import ChatMessages from '@/components/chat/ChatMessages/ChatMessages';
import ConversationHistorySheet from '@/components/chat/ConversationHistorySheet/ConversationHistorySheet';
import FollowUpChips from '@/components/chat/FollowUpChips/FollowUpChips';
import { useTurnstile } from '@/components/turnstile/TurnstileContext';
import { ASK_AI_PROMPT_PREFIX, ASK_AI_PROMPT_SUFFIX, ChatRole } from '@/constants/chat';
import { useChat } from '@/hooks/useChat';
import { useSignInGate } from '@/hooks/useSignInGate';
import { useViewerReset } from '@/hooks/useViewerReset';
import { useContextTrials } from '@/hooks/useWorkspace';
import { useSession } from '@/services/auth';
import { useAppStore } from '@/store/appStore';

interface ChatPanelProps {
  onCitationClick: (trialRef: string) => void;
  /** Runs after an answer's trials go back on the map, so a layout can reveal it. */
  onShowTurn?: () => void;
}

function ChatPanel({ onCitationClick, onShowTurn }: ChatPanelProps) {
  const { t } = useTranslation();
  const turnstile = useTurnstile();
  const getTurnstileToken = useCallback(() => turnstile.token, [turnstile.token]);
  const {
    messages,
    status,
    sessionId,
    sendMessage: sendNow,
    stop,
    reset,
    open: openConversation,
  } = useChat({
    getTurnstileToken,
    verificationId: turnstile.verificationId,
  });
  const { send: sendMessage, prompt } = useSignInGate((text, refs) => void sendNow(text, refs));
  useViewerReset(reset);
  const { data: session } = useSession();
  const signedIn = Boolean(session && !session.user.isAnonymous);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [draft, setDraft] = useState(() => useAppStore.getState().pendingMessage ?? undefined);
  const setPendingMessage = useAppStore((state) => state.setPendingMessage);

  useEffect(() => {
    if (draft) setPendingMessage(null);
  }, [draft, setPendingMessage]);

  const tourMessages = useAppStore((state) => state.tour?.messages);
  const removeFromContext = useAppStore((state) => state.removeFromContext);
  const contextTrials = useContextTrials();
  const displayMessages = tourMessages ?? messages;

  const handleSend = (text: string) => {
    setDraft(undefined);
    sendMessage(
      text,
      contextTrials.map((trial) => trial.trialRef)
    );
  };

  const handleAskAi = (text: string) => {
    sendMessage(`${ASK_AI_PROMPT_PREFIX}"${text}"${ASK_AI_PROMPT_SUFFIX}`);
  };

  // The answer's trials ride along as context, so the agent searches from them instead of asking again.
  const handleFindMore = (trialRefs: string[]) => {
    sendMessage(t('chat.findMorePrompt'), trialRefs);
  };

  const suggestions = useMemo(() => {
    const lastAssistant = displayMessages.findLast(
      (message) => message.role === ChatRole.Assistant
    );
    return lastAssistant?.followUpQuestions ?? [];
  }, [displayMessages]);

  return (
    <div className="bg-card flex h-full flex-col">
      <ChatHeader
        onNewConversation={reset}
        onOpenHistory={signedIn ? () => setHistoryOpen(true) : undefined}
      />
      <ChatMessages
        messages={displayMessages}
        sessionId={sessionId}
        onCitationClick={onCitationClick}
        onAskAi={handleAskAi}
        onFindMore={handleFindMore}
        busy={status === 'streaming' || tourMessages !== undefined}
        onShowTurn={onShowTurn}
      />
      <div className="border-border bg-secondary/60 relative flex flex-col gap-3 border-t p-2">
        <FollowUpChips questions={suggestions} onSelect={handleSend} />
        {/* Remounts once the draft is used, since the form resets to its default value. */}
        <ChatInput
          key={draft === undefined ? 'empty' : 'draft'}
          draft={draft}
          onSend={handleSend}
          onStop={stop}
          status={status}
          contextTrials={contextTrials}
          onRemoveContext={removeFromContext}
        />
        <ChatDisclaimer />
      </div>
      <SignInPrompt {...prompt} />
      {signedIn && (
        <ConversationHistorySheet
          open={historyOpen}
          onOpenChange={setHistoryOpen}
          activeId={sessionId}
          onOpenConversation={openConversation}
          onActiveDeleted={reset}
        />
      )}
    </div>
  );
}

export default ChatPanel;
