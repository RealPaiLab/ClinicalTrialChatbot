import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Item, ItemActions, ItemContent } from '@/components/ui/item';
import ActionTooltip from '@/components/common/ActionTooltip/ActionTooltip';
import { cn } from '@/lib/utils';
import type { ConversationListItem } from '@/types/conversation';

const DATE_FORMAT: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' };

interface ConversationRowProps {
  conversation: ConversationListItem;
  active: boolean;
  busy: boolean;
  onOpen: (id: string) => void;
  onDelete: (id: string) => void;
}

/** One stored conversation; deleting asks once more, since it cannot be undone. */
function ConversationRow({ conversation, active, busy, onOpen, onDelete }: ConversationRowProps) {
  const { t, i18n } = useTranslation();
  const [confirming, setConfirming] = useState(false);
  const title = conversation.title ?? t('history.untitled');

  return (
    <Item
      role="listitem"
      className={cn(
        'hover:bg-accent/40 items-center rounded-none px-4 py-3 focus-visible:ring-0',
        active && 'bg-accent/60'
      )}
    >
      <ItemContent className="gap-0">
        <button
          type="button"
          disabled={busy}
          aria-current={active || undefined}
          className="flex min-w-0 cursor-pointer flex-col items-start gap-1 text-left disabled:cursor-default"
          onClick={() => onOpen(conversation.id)}
        >
          <span className="line-clamp-2 text-sm leading-snug font-medium">{title}</span>
          <span className="text-caption">
            {new Date(conversation.updatedAt).toLocaleDateString(i18n.language, DATE_FORMAT)}
          </span>
        </button>
      </ItemContent>

      <ItemActions className="gap-1">
        {confirming ? (
          <>
            <Button variant="ghost" size="sm" onClick={() => setConfirming(false)}>
              {t('history.cancel')}
            </Button>
            <Button
              variant="destructive"
              size="sm"
              disabled={busy}
              onClick={() => onDelete(conversation.id)}
            >
              {t('history.confirmDelete')}
            </Button>
          </>
        ) : (
          <ActionTooltip label={t('history.delete')}>
            <Button
              variant="action"
              size="icon"
              disabled={busy}
              aria-label={`${t('history.delete')} (${title})`}
              onClick={() => setConfirming(true)}
            >
              <Trash2 />
            </Button>
          </ActionTooltip>
        )}
      </ItemActions>
    </Item>
  );
}

export default ConversationRow;
