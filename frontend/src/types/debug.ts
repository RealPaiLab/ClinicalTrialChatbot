export interface DebugSearchParams {
  cancerTypes?: string[];
  locations?: string[];
  statuses?: string[];
  phases?: string[];
  treatmentTypes?: string[];
  diseaseStages?: string[];
  dataSources?: string[];
  query?: string;
  semantic?: string;
  embeddingProvider?: string;
  limit?: number;
  offset?: number;
}
