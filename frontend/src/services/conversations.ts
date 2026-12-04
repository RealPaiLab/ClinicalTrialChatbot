import { queryOptions } from '@tanstack/react-query';
import { apiFetch, apiGet } from '@/services/api';
import type { ConversationDetail, ConversationListItem } from '@/types/conversation';

export const CONVERSATIONS_QUERY_ROOT = ['conversations'] as const;

export function conversationsQuery() {
  return queryOptions({
    queryKey: CONVERSATIONS_QUERY_ROOT,
    queryFn: ({ signal }) => apiGet<ConversationListItem[]>('/conversations', { signal }),
  });
}

export function conversationQuery(id: string) {
  return queryOptions({
    queryKey: [...CONVERSATIONS_QUERY_ROOT, id],
    queryFn: ({ signal }) => apiGet<ConversationDetail>(`/conversations/${id}`, { signal }),
    staleTime: 0,
  });
}

export async function deleteConversation(id: string): Promise<void> {
  await apiFetch(`/conversations/${id}`, { method: 'DELETE' });
}
