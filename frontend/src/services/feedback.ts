import { apiPost } from '@/services/api';
import type { SubmitFeedbackParams } from '@/types/feedback';

export async function submitFeedback({
  sessionId,
  observationId,
  score,
  comment,
  suggestedNctNumbers,
}: SubmitFeedbackParams): Promise<void> {
  await apiPost('/feedback', {
    session_id: sessionId,
    observation_id: observationId,
    score,
    comment: comment || null,
    suggested_nct_numbers: suggestedNctNumbers ?? [],
  });
}
