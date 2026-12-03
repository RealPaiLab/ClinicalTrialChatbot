import type { ChatStatus } from 'ai';
import { useTranslation } from 'react-i18next';
import {
  PromptInput,
  PromptInputBody,
  PromptInputFooter,
  PromptInputHeader,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputTools,
  type PromptInputMessage,
} from '@/components/ai-elements/prompt-input';
import AskAiHint from '@/components/chat/AskAiHint/AskAiHint';
import SelectedTrials from '@/components/chat/SelectedTrials/SelectedTrials';
import type { Trial } from '@/types/trial';

interface ChatInputProps {
  /** Text to start with, e.g. a message typed before signing in. */
  draft?: string;
  onSend: (text: string) => void;
  onStop: () => void;
  status: ChatStatus;
  contextTrials: Trial[];
  onRemoveContext: (trialRef: string) => void;
}

function ChatInput({
  draft,
  onSend,
  onStop,
  status,
  contextTrials,
  onRemoveContext,
}: ChatInputProps) {
  const { t } = useTranslation();

  const handleSubmit = (message: PromptInputMessage) => {
    if (status === 'streaming') {
      onStop();
      return;
    }
    const text = message.text.trim();
    if (!text) {
      return;
    }
    onSend(text);
  };

  return (
    <PromptInput
      onSubmit={handleSubmit}
      data-tour="chat-input"
      className="bg-background relative rounded-lg shadow-sm"
    >
      <div className="absolute top-2 right-2 z-10">
        <AskAiHint />
      </div>
      {contextTrials.length > 0 && (
        <PromptInputHeader>
          <SelectedTrials trials={contextTrials} onRemove={onRemoveContext} />
        </PromptInputHeader>
      )}
      <PromptInputBody>
        {/* Clears the help icon pinned in the corner. */}
        <PromptInputTextarea
          placeholder={t('chat.placeholder')}
          defaultValue={draft}
          className="min-h-14 pr-8"
        />
      </PromptInputBody>
      <PromptInputFooter>
        <PromptInputTools>
          <span className="text-caption text-muted-foreground px-1">{t('chat.sendHint')}</span>
        </PromptInputTools>
        <PromptInputSubmit status={status} />
      </PromptInputFooter>
    </PromptInput>
  );
}

export default ChatInput;
