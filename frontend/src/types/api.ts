export interface RequestOptions {
  signal?: AbortSignal;
  /** Snake_case paths whose nested keys are data, not field names, and must stay as sent. */
  stopPaths?: string[];
}
