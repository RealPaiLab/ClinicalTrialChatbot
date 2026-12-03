export interface SubmitFeedbackParams {
  sessionId: string;
  observationId: string;
  score: 0 | 1;
  comment?: string;
  suggestedNctNumbers?: string[];
}
