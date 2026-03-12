import type { DimensionKey, OptionKey } from './questions';

export type AnswersMap = Record<string, OptionKey>;

export type DimensionScore = {
  sum: number;
  count: number;
  avg: number;
};

export type DimensionScoresMap = Record<DimensionKey, DimensionScore>;

export type BenchmarkSnapshot = {
  valid_response_count: number;
  overall_avg: number | string;
  culture_avg: number | string;
  strategy_avg: number | string;
  data_avg: number | string;
  technology_avg: number | string;
  execution_avg: number | string;
};

export type SubmitPayload = {
  company_name: string;
  respondent_name: string;
  email?: string;
  completion_seconds: number;
  source: string;
  consent: boolean;
  answers: AnswersMap;
};

export type SubmitResponse = {
  ok: boolean;
  id?: string;
  result_token?: string;
  overall_score?: number;
  advertiser_type?: string;
  dimension_scores?: Record<string, DimensionScore>;
  benchmark_snapshot?: BenchmarkSnapshot;
  error?: string;
};

export type ResultRow = {
  id: string;
  created_at: string;
  company_name: string;
  respondent_name: string;
  email?: string;
  answers_json: string;
  dimension_scores_json: string;
  overall_score: number;
  advertiser_type: string;
  benchmark_snapshot_json: string;
  result_token: string;
  viewed_at?: string;
  status: string;
  [key: string]: string | number | undefined;
};
