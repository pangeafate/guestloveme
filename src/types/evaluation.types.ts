/**
 * Evaluation Types for SP_006: Evaluation System
 * Defines all evaluation-related interfaces for hotel assessment
 *
 * @see 00_IMPLEMENTATION/SPRINTS/SP_006_Evaluation_System.md
 */

import type { Criterion } from './criteria.types';

/**
 * Assessment level for a criterion
 */
export type AssessmentLevel =
  | 'great'
  | 'ok'
  | 'needs_improvement'
  | 'no_evidence';

/**
 * Evidence source supporting an assessment
 */
export interface Evidence {
  /** Source of the evidence (e.g., "TripAdvisor Review", "Hotel Website") */
  source: string;

  /** URL to the evidence (if available) */
  url?: string;

  /** Relevant excerpt or quote from the source */
  excerpt: string;

  /** How relevant this evidence is to the criterion (0.0-1.0) */
  relevance: number;

  /** When this evidence was collected or published */
  date?: string;
}

/**
 * Assessment for a single criterion
 */
export interface Assessment {
  /** ID of the criterion being assessed */
  criterionId: string;

  /** Assessment level: great, ok, needs_improvement, or no_evidence */
  level: AssessmentLevel;

  /** Numeric score (0-100) for this criterion */
  score: number;

  /** Brief summary of the assessment (1-2 sentences) */
  summary: string;

  /** Array of evidence sources (2-4 items) */
  evidence: Evidence[];

  /** AI synthesis explaining the assessment and evidence */
  synthesis: string;
}

/**
 * Recommendation for improvement
 */
export interface Recommendation {
  /** ID of the criterion this recommendation addresses */
  criterionId: string;

  /** Recommendation title */
  title: string;

  /** Specific action to take */
  action: string;

  /** Expected impact: 'high', 'medium', or 'low' */
  impact: 'high' | 'medium' | 'low';

  /** Required effort: 'high', 'medium', or 'low' */
  effort: 'high' | 'medium' | 'low';

  /** Estimated timeline to implement */
  timeline: string;

  /** AI reasoning for this recommendation */
  reasoning: string;
}

/**
 * Complete evaluation result
 */
export interface EvaluationResult {
  /** Whether the evaluation was successful */
  success: boolean;

  /** Hotel ID that was evaluated */
  hotelId: string;

  /** Category ID used for evaluation */
  categoryId: string;

  /** Array of assessments (one per criterion) */
  assessments: Assessment[];

  /** Overall score (weighted average, 0-100) */
  overallScore: number;

  /** Distribution of assessment levels */
  distribution: {
    great: number;
    ok: number;
    needs_improvement: number;
    no_evidence: number;
  };

  /** Quick win recommendations (low effort, high impact) */
  quickWins: Recommendation[];

  /** Long-term recommendations (higher effort, high impact) */
  longTermPlan: Recommendation[];

  /** Metadata about the evaluation */
  metadata?: {
    /** When the evaluation was performed */
    evaluatedAt: string;

    /** Total criteria evaluated */
    totalCriteria: number;

    /** Number of evidence sources analyzed */
    evidenceCount: number;

    /** Average confidence score (0.0-1.0) */
    averageConfidence?: number;
  };

  /** Error message if success is false */
  error?: string;
}

/**
 * State machine for evaluation flow
 */
export type EvaluationFlowState =
  | 'idle'
  | 'evaluating'
  | 'results_displayed'
  | 'recommendations_displayed'
  | 'exported'
  | 'error';

/**
 * Request parameters for evaluation
 */
export interface EvaluationRequest {
  /** Hotel ID to evaluate */
  hotelId: string;

  /** Category ID to use for evaluation */
  categoryId: string;

  /** Criteria to evaluate against */
  criteria: Criterion[];

  /** Optional: Include detailed evidence in response */
  includeEvidence?: boolean;

  /** Optional: Generate recommendations */
  includeRecommendations?: boolean;
}

/**
 * Helper type for assessment distribution percentages
 */
export interface AssessmentDistribution {
  /** Percentage of criteria rated as 'great' */
  great: number;

  /** Percentage of criteria rated as 'ok' */
  ok: number;

  /** Percentage of criteria rated as 'needs_improvement' */
  needs_improvement: number;

  /** Percentage of criteria with no evidence */
  no_evidence: number;
}
