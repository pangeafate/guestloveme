/**
 * Evaluation Service for SP_006: Evaluation System
 *
 * Provides functions to evaluate hotel performance against category-specific criteria.
 *
 * Phase 0: Returns mock data from JSON file with simulated 3-second delay
 * Phase 1: Will integrate with n8n webhook for real-time AI evaluation
 *
 * @see 00_IMPLEMENTATION/SPRINTS/SP_006_Evaluation_System.md
 */

import type {
  EvaluationResult,
  Assessment,
  AssessmentLevel,
} from '@/types/evaluation.types';
import type { Criterion } from '@/types/criteria.types';
import mockData from '@/data/mock/criteriaEvaluation.json';

/**
 * Evaluates a hotel against specified criteria
 *
 * @param hotelId - The hotel identifier (e.g., "grand-palace-hotel")
 * @param criteria - Array of criteria to evaluate against
 * @returns Promise resolving to EvaluationResult with assessments and recommendations
 *
 * @example
 * ```typescript
 * const result = await evaluateCriteria('grand-palace-hotel', criteria)
 * if (result.success) {
 *   console.log(`Overall score: ${result.overallScore}`)
 *   console.log(`Quick wins: ${result.quickWins.length}`)
 *   console.log(`Distribution:`, result.distribution)
 * }
 * ```
 */
export async function evaluateCriteria(
  hotelId: string,
  criteria: Criterion[]
): Promise<EvaluationResult> {
  try {
    // Simulate realistic analysis delay (3 seconds)
    // This mimics the time AI would need to analyze online evidence
    await new Promise((resolve) => setTimeout(resolve, 3000));

    // Find evaluation for the requested hotel
    const evaluationData = mockData.evaluations.find(
      (evalData) => evalData.hotelId === hotelId
    );

    // Fall back to default evaluation if hotel not found
    const evaluation = evaluationData || mockData.default;

    // Calculate distribution counts and percentages
    const distribution = calculateDistribution(evaluation.assessments);

    // Calculate overall score (weighted by importance)
    const overallScore = calculateOverallScore(
      evaluation.assessments,
      criteria
    );

    // Extract metadata
    const metadata = {
      evaluatedAt: new Date().toISOString(),
      totalCriteria: evaluation.assessments.length,
      evidenceCount: evaluation.assessments.reduce(
        (total, assessment) => total + assessment.evidence.length,
        0
      ),
      averageConfidence: calculateAverageConfidence(evaluation.assessments),
    };

    console.log('✅ Evaluation completed:', {
      hotelId: evaluation.hotelId,
      categoryId: evaluation.categoryId,
      overallScore,
      distribution,
      quickWins: evaluation.quickWins.length,
      longTermRecommendations: evaluation.longTermPlan.length,
    });

    return {
      success: true,
      hotelId: evaluation.hotelId,
      categoryId: evaluation.categoryId,
      assessments: evaluation.assessments,
      overallScore,
      distribution,
      quickWins: evaluation.quickWins,
      longTermPlan: evaluation.longTermPlan,
      metadata,
    };
  } catch (error) {
    console.error('❌ Evaluation failed:', error);

    return {
      success: false,
      hotelId,
      categoryId: '',
      assessments: [],
      overallScore: 0,
      distribution: {
        great: 0,
        ok: 0,
        needs_improvement: 0,
        no_evidence: 0,
      },
      quickWins: [],
      longTermPlan: [],
      error: 'Unable to complete evaluation. Please try again.',
    };
  }
}

/**
 * Calculate the distribution of assessment levels
 *
 * @param assessments - Array of assessments to analyze
 * @returns Object with counts for each assessment level
 */
function calculateDistribution(assessments: Assessment[]): {
  great: number;
  ok: number;
  needs_improvement: number;
  no_evidence: number;
} {
  const total = assessments.length;

  if (total === 0) {
    return {
      great: 0,
      ok: 0,
      needs_improvement: 0,
      no_evidence: 0,
    };
  }

  const counts = {
    great: assessments.filter((a) => a.level === 'great').length,
    ok: assessments.filter((a) => a.level === 'ok').length,
    needs_improvement: assessments.filter(
      (a) => a.level === 'needs_improvement'
    ).length,
    no_evidence: assessments.filter((a) => a.level === 'no_evidence').length,
  };

  return counts;
}

/**
 * Calculate distribution as percentages
 *
 * @param assessments - Array of assessments to analyze
 * @returns Object with percentage values for each assessment level
 */
export function calculateDistributionPercentages(assessments: Assessment[]): {
  great: number;
  ok: number;
  needs_improvement: number;
  no_evidence: number;
} {
  const total = assessments.length;

  if (total === 0) {
    return {
      great: 0,
      ok: 0,
      needs_improvement: 0,
      no_evidence: 0,
    };
  }

  const counts = calculateDistribution(assessments);

  return {
    great: Math.round((counts.great / total) * 100),
    ok: Math.round((counts.ok / total) * 100),
    needs_improvement: Math.round((counts.needs_improvement / total) * 100),
    no_evidence: Math.round((counts.no_evidence / total) * 100),
  };
}

/**
 * Calculate overall score as weighted average
 * High importance criteria count for more in the final score
 *
 * @param assessments - Array of assessments
 * @param criteria - Array of criteria (for importance weights)
 * @returns Overall score from 0-100
 */
function calculateOverallScore(
  assessments: Assessment[],
  criteria: Criterion[]
): number {
  if (assessments.length === 0) return 0;

  // Create a map of criterion IDs to importance scores
  const importanceMap = new Map<string, number>();
  criteria.forEach((criterion) => {
    importanceMap.set(criterion.id, criterion.importanceScore);
  });

  // Calculate weighted sum
  let weightedSum = 0;
  let totalWeight = 0;

  assessments.forEach((assessment) => {
    const weight = importanceMap.get(assessment.criterionId) || 5; // Default weight if not found
    weightedSum += assessment.score * weight;
    totalWeight += weight;
  });

  // Return weighted average
  return totalWeight > 0 ? Math.round(weightedSum / totalWeight) : 0;
}

/**
 * Calculate average confidence from evidence sources
 *
 * @param assessments - Array of assessments
 * @returns Average confidence score (0.0-1.0)
 */
function calculateAverageConfidence(assessments: Assessment[]): number {
  if (assessments.length === 0) return 0;

  let totalRelevance = 0;
  let evidenceCount = 0;

  assessments.forEach((assessment) => {
    assessment.evidence.forEach((evidence) => {
      totalRelevance += evidence.relevance;
      evidenceCount++;
    });
  });

  return evidenceCount > 0
    ? Math.round((totalRelevance / evidenceCount) * 100) / 100
    : 0;
}

/**
 * Get assessments by level
 * Utility function for filtering assessments
 *
 * @param assessments - Full assessments array
 * @param level - Assessment level to filter by
 * @returns Filtered array of assessments
 */
export function getAssessmentsByLevel(
  assessments: Assessment[],
  level: AssessmentLevel
): Assessment[] {
  return assessments.filter((a) => a.level === level);
}

/**
 * Get assessment for specific criterion
 *
 * @param assessments - Full assessments array
 * @param criterionId - Criterion ID to find
 * @returns Assessment or undefined if not found
 */
export function getAssessmentForCriterion(
  assessments: Assessment[],
  criterionId: string
): Assessment | undefined {
  return assessments.find((a) => a.criterionId === criterionId);
}

/**
 * Get color class for assessment level
 * Used for UI visualization
 *
 * @param level - Assessment level
 * @returns Tailwind color class
 *
 * @example
 * ```typescript
 * getAssessmentColor('great'); // "bg-green-500"
 * getAssessmentColor('needs_improvement'); // "bg-orange-500"
 * ```
 */
export function getAssessmentColor(level: AssessmentLevel): string {
  switch (level) {
    case 'great':
      return 'bg-green-500';
    case 'ok':
      return 'bg-blue-500';
    case 'needs_improvement':
      return 'bg-orange-500';
    case 'no_evidence':
      return 'bg-gray-400';
    default:
      return 'bg-gray-400';
  }
}

/**
 * Get human-readable label for assessment level
 *
 * @param level - Assessment level
 * @returns Display label
 */
export function getAssessmentLabel(level: AssessmentLevel): string {
  switch (level) {
    case 'great':
      return 'Great';
    case 'ok':
      return 'OK';
    case 'needs_improvement':
      return 'Needs Improvement';
    case 'no_evidence':
      return 'No Evidence';
    default:
      return 'Unknown';
  }
}

/**
 * Phase 1 Migration Notes:
 *
 * Replace mock data loading with n8n webhook call:
 *
 * ```typescript
 * const response = await fetch(import.meta.env.VITE_N8N_EVALUATION_WEBHOOK, {
 *   method: 'POST',
 *   headers: { 'Content-Type': 'application/json' },
 *   body: JSON.stringify({
 *     hotelId,
 *     criteria: criteria.map(c => ({
 *       id: c.id,
 *       name: c.name,
 *       description: c.description,
 *       importance: c.importance
 *     }))
 *   })
 * })
 *
 * const data = await response.json()
 * return data
 * ```
 */
