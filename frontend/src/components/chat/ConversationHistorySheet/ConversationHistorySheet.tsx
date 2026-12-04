import { Fragment } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ChevronLeft, History } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ItemGroup, ItemSeparator } from '@/components/ui/item';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Skeleton } from '@/components/ui/skeleton';
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import ConversationRow from '@/components/chat/ConversationRow/ConversationRow';
import ActionTooltip from '@/components/common/ActionTooltip/ActionTooltip';
import {
  CONVERSATIONS_QUERY_ROOT,
  conversationQuery,
  conversationsQuery,
  deleteConversation,
} from '@/services/conversations';
import type { ConversationDetail } from '@/types/conversation';

interface ConversationHistorySheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  activeId: string;
  onOpenConversation: (detail: ConversationDetail) => void;
  /** Runs when the conversation on screen was deleted, so the chat can start afresh. */
  onActiveDeleted: () => void;
}

const SKELETON_ROWS = 3;

function ConversationHistorySheet({
  open,
  onOpenChange,
  activeId,
  onOpenConversation,
  onActiveDeleted,
}: ConversationHistorySheetProps) {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const list = useQuery({ ...conversationsQuery(), enabled: open });

  const opening = useMutation({
    mutationFn: (id: string) => queryClient.fetchQuery(conversationQuery(id)),
    onSuccess: (detail) => {
      onOpenConversation(detail);
      onOpenChange(false);
    },
  });

  const removing = useMutation({
    mutationFn: deleteConversation,
    onSuccess: (_, id) => {
      queryClient.removeQueries({ queryKey: [...CONVERSATIONS_QUERY_ROOT, id] });
      void queryClient.invalidateQueries({ queryKey: CONVERSATIONS_QUERY_ROOT, exact: true });
      if (id === activeId) onActiveDeleted();
    },
  });

  const conversations = list.data ?? [];
  const failed = list.isError || opening.isError || removing.isError;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="left"
        showCloseButton={false}
        aria-describedby={undefined}
        className="w-full gap-0 p-0 sm:max-w-md"
      >
        <ActionTooltip label={t('history.close')}>
          <SheetClose
            aria-label={t('history.close')}
            className="border-border bg-popover text-muted-foreground hover:text-foreground focus-visible:ring-ring absolute top-1/2 -right-4 flex h-16 w-4 -translate-y-1/2 cursor-pointer items-center justify-center rounded-r-full border border-l-0 shadow-sm transition-colors focus-visible:ring-2 focus-visible:outline-none"
          >
            <ChevronLeft className="size-3" />
          </SheetClose>
        </ActionTooltip>

        <SheetHeader className="border-border border-b">
          <SheetTitle>{t('history.title')}</SheetTitle>
        </SheetHeader>

        {failed && (
          <p role="alert" className="text-destructive border-border border-b px-4 py-2 text-sm">
            {t('history.failed')}
          </p>
        )}

        {list.isPending ? (
          <div className="flex flex-col gap-3 p-4" aria-busy>
            {Array.from({ length: SKELETON_ROWS }, (_, index) => (
              <Skeleton key={index} className="h-10 w-full" />
            ))}
          </div>
        ) : conversations.length === 0 ? (
          <div className="text-muted-foreground flex flex-1 flex-col items-center justify-center gap-2 p-6 text-center">
            <History className="size-6" />
            <p className="text-sm">{t('history.emptyTitle')}</p>
            <p className="text-caption max-w-xs">{t('history.emptyHint')}</p>
          </div>
        ) : (
          <ScrollArea className="min-h-0 flex-1">
            <ItemGroup role="list" className="gap-0">
              {conversations.map((conversation, index) => (
                <Fragment key={conversation.id}>
                  {index > 0 && <ItemSeparator className="my-0" />}
                  <ConversationRow
                    conversation={conversation}
                    active={conversation.id === activeId}
                    busy={opening.isPending || removing.isPending}
                    onOpen={(id) => opening.mutate(id)}
                    onDelete={(id) => removing.mutate(id)}
                  />
                </Fragment>
              ))}
            </ItemGroup>
          </ScrollArea>
        )}
      </SheetContent>
    </Sheet>
  );
}

export default ConversationHistorySheet;
