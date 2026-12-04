import { ChatRole, SELECTED_TRIALS_PROMPT } from '@/constants/chat';
import type { ConversationDetail } from '@/types/conversation';
import type { ChatMessage, ResultTurn, Trial } from '@/types/trial';

const CONTEXT_SEPARATOR = `\n\n${SELECTED_TRIALS_PROMPT}`;

/** Splits a sent message back into what the patient typed and the trials it carried. */
function splitContext(sent: string): Pick<ChatMessage, 'content' | 'contextTrialRefs'> {
  const [content, refs] = sent.split(CONTEXT_SEPARATOR);
  const contextTrialRefs = refs
    ?.split(',')
    .map((ref) => ref.trim())
    .filter(Boolean);
  return { content, contextTrialRefs: contextTrialRefs?.length ? contextTrialRefs : undefined };
}

/** A stored conversation as chat messages plus the answers that put trials on the map. */
export function restoredConversation(detail: ConversationDetail): {
  messages: ChatMessage[];
  turns: ResultTurn[];
} {
  const byRef = new Map(detail.trials.map((trial) => [trial.trialRef, trial]));
  const pairs = detail.turns.map((turn, index) => {
    const user = splitContext(turn.userMessage);
    const trials = (turn.reply?.usedTrialRefs ?? [])
      .map((ref) => byRef.get(ref))
      .filter((trial): trial is Trial => trial !== undefined);
    const assistantId = `${detail.id}-${index}`;
    const messages: ChatMessage[] = [
      { id: `${assistantId}-user`, role: ChatRole.User, ...user },
      ...(turn.reply
        ? [
            {
              id: assistantId,
              role: ChatRole.Assistant,
              content: turn.reply.message,
              trials,
              followUpQuestions: turn.reply.followUpQuestions,
            },
          ]
        : []),
    ];
    const resultTurn: ResultTurn | null =
      trials.length > 0 ? { id: assistantId, question: user.content, trials } : null;
    return { messages, resultTurn };
  });
  return {
    messages: pairs.flatMap((pair) => pair.messages),
    turns: pairs.flatMap((pair) => (pair.resultTurn ? [pair.resultTurn] : [])),
  };
}
