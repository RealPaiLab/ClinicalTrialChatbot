export interface StreamChatParams {
  sessionId: string;
  message: string;
  turnstileToken?: string | null;
  verificationId?: string;
  signal?: AbortSignal;
}
