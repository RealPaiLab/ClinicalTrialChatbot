import type { Trial } from '@/types/trial';

export interface ConversationListItem {
  id: string;
  title: string | null;
  updatedAt: string;
}

export interface ConversationReply {
  message: string;
  usedTrialRefs: string[];
  followUpQuestions: string[];
}

export interface ConversationTurn {
  /** As sent, including any context-trial suffix the chat appended. */
  userMessage: string;
  reply: ConversationReply | null;
}

export interface ConversationDetail {
  id: string;
  title: string | null;
  turns: ConversationTurn[];
  trials: Trial[];
}
