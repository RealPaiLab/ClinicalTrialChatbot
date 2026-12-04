import { History, SquarePen } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import ActionTooltip from '@/components/common/ActionTooltip/ActionTooltip';

interface ChatHeaderProps {
  onNewConversation: () => void;
  /** Absent for anonymous visitors, who have no stored conversations. */
  onOpenHistory?: () => void;
}

function ChatHeader({ onNewConversation, onOpenHistory }: ChatHeaderProps) {
  const { t } = useTranslation();

  return (
    <header className="border-border flex items-center justify-end gap-0.5 border-b px-2 py-1">
      {onOpenHistory && (
        <ActionTooltip label={t('history.open')}>
          <Button
            variant="action"
            size="icon"
            aria-label={t('history.open')}
            onClick={onOpenHistory}
          >
            <History />
          </Button>
        </ActionTooltip>
      )}
      <ActionTooltip label={t('chat.newConversation')}>
        <Button
          variant="action"
          size="icon"
          aria-label={t('chat.newConversation')}
          onClick={onNewConversation}
        >
          <SquarePen />
        </Button>
      </ActionTooltip>
    </header>
  );
}

export default ChatHeader;
