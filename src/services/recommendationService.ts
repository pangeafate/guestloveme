/**
 * Recommendation Service for SP_006: Evaluation System
 *
 * Provides functions to filter and prioritize recommendations based on assessments.
 *
 * Phase 0: Filters recommendations from mock data
 * Phase 1: Will use AI to generate context-aware recommendations
 *
 * @see 00_IMPLEMENTATION/SPRINTS/SP_006_Evaluation_System.md
 */

import type {
  Assessment,
  Recommendation,
  AssessmentLevel,
} from '@/types/evaluation.types';
import type { Criterion } from '@/types/criteria.types';

/**
 * Get quick win recommendations (low effort, high impact)
 *
 * @param assessments - Array of assessments for the hotel
 * @param criteria - Array of criteria for context
 * @returns Filtered array of quick win recommendations
 *
 * @example
 * ```typescript
 * const quickWins = getQuickWins(assessments, criteria)
 * console.log(`Found ${quickWins.length} quick wins`)
 * ```
 */
export function getQuickWins(
  assessments: Assessment[],
  criteria: Criterion[]
): Recommendation[] {
  // In Phase 0, this would typically come from the evaluation result
  // For now, this is a utility to filter recommendations
  // The actual recommendations come from evaluationService

  // Filter for recommendations that are:
  // 1. High impact
  // 2. Low or medium effort
  // 3. Address criteria that need improvement or have no evidence

  const improvementNeeded = assessments.filter(
    (a) => a.level === 'needs_improvement' || a.level === 'no_evidence'
  );

  // Create map of criterion importance
  const importanceMap = new Map<string, Criterion>();
  criteria.forEach((criterion) => {
    importanceMap.set(criterion.id, criterion);
  });

  // Sort by priority: high importance criteria first
  return improvementNeeded
    .map((assessment) => {
      const criterion = importanceMap.get(assessment.criterionId);
      return {
        assessment,
        criterion,
      };
    })
    .filter((item) => item.criterion !== undefined)
    .sort((a, b) => {
      // Sort by importance score (descending)
      const scoreA = a.criterion?.importanceScore || 0;
      const scoreB = b.criterion?.importanceScore || 0;
      return scoreB - scoreA;
    })
    .slice(0, 3) // Take top 3
    .map((item, index) => ({
      criterionId: item.assessment.criterionId,
      title: `Improve ${item.criterion?.name}`,
      action: `Address issues identified in assessment: ${item.assessment.summary}`,
      impact: 'high' as const,
      effort: 'low' as const,
      timeline: '2-8 weeks',
      reasoning: `This is a high-priority criterion (importance: ${item.criterion?.importance}) that needs improvement. Quick action here will have immediate positive impact.`,
    }));
}

/**
 * Get long-term improvement recommendations (higher effort, high impact)
 *
 * @param assessments - Array of assessments for the hotel
 * @param criteria - Array of criteria for context
 * @returns Filtered array of long-term recommendations
 *
 * @example
 * ```typescript
 * const longTerm = getLongTermPlan(assessments, criteria)
 * console.log(`Found ${longTerm.length} long-term recommendations`)
 * ```
 */
export function getLongTermPlan(
  assessments: Assessment[],
  criteria: Criterion[]
): Recommendation[] {
  // Filter for recommendations that are:
  // 1. High impact
  // 2. High effort
  // 3. Address strategic gaps

  const improvementNeeded = assessments.filter(
    (a) =>
      a.level === 'needs_improvement' ||
      a.level === 'no_evidence' ||
      a.level === 'ok'
  );

  // Create map of criterion importance
  const importanceMap = new Map<string, Criterion>();
  criteria.forEach((criterion) => {
    importanceMap.set(criterion.id, criterion);
  });

  // Sort by strategic importance
  return improvementNeeded
    .map((assessment) => {
      const criterion = importanceMap.get(assessment.criterionId);
      return {
        assessment,
        criterion,
      };
    })
    .filter((item) => item.criterion !== undefined)
    .filter((item) => {
      // Focus on high importance criteria for long-term planning
      return item.criterion?.importance === 'high';
    })
    .sort((a, b) => {
      // Sort by score (ascending) - focus on biggest gaps first
      return a.assessment.score - b.assessment.score;
    })
    .slice(0, 3) // Take top 3 strategic improvements
    .map((item) => ({
      criterionId: item.assessment.criterionId,
      title: `Strategic Upgrade: ${item.criterion?.name}`,
      action: `Long-term investment to transform ${item.criterion?.name.toLowerCase()}. ${item.assessment.summary}`,
      impact: 'high' as const,
      effort: 'high' as const,
      timeline: '6-18 months',
      reasoning: `This high-importance criterion (${item.criterion?.importance}) requires significant investment but will provide substantial competitive advantage. Current score: ${item.assessment.score}/100.`,
    }));
}

/**
 * Filter recommendations by effort level
 *
 * @param recommendations - Array of recommendations
 * @param effort - Effort level to filter by
 * @returns Filtered recommendations
 */
export function filterByEffort(
  recommendations: Recommendation[],
  effort: 'low' | 'medium' | 'high'
): Recommendation[] {
  return recommendations.filter((r) => r.effort === effort);
}

/**
 * Filter recommendations by impact level
 *
 * @param recommendations - Array of recommendations
 * @param impact - Impact level to filter by
 * @returns Filtered recommendations
 */
export function filterByImpact(
  recommendations: Recommendation[],
  impact: 'low' | 'medium' | 'high'
): Recommendation[] {
  return recommendations.filter((r) => r.impact === impact);
}

/**
 * Get recommendations for a specific criterion
 *
 * @param recommendations - Array of recommendations
 * @param criterionId - Criterion ID to filter by
 * @returns Filtered recommendations
 */
export function getRecommendationsForCriterion(
  recommendations: Recommendation[],
  criterionId: string
): Recommendation[] {
  return recommendations.filter((r) => r.criterionId === criterionId);
}

/**
 * Sort recommendations by priority
 * Priority = high impact + low effort = quick wins
 *
 * @param recommendations - Array of recommendations to sort
 * @returns Sorted recommendations (highest priority first)
 */
export function sortByPriority(
  recommendations: Recommendation[]
): Recommendation[] {
  return [...recommendations].sort((a, b) => {
    // Calculate priority score
    const scoreA = getPriorityScore(a);
    const scoreB = getPriorityScore(b);
    return scoreB - scoreA;
  });
}

/**
 * Calculate priority score for a recommendation
 * High impact + low effort = high priority
 *
 * @param recommendation - Recommendation to score
 * @returns Priority score (higher is better)
 *
 * @internal
 */
function getPriorityScore(recommendation: Recommendation): number {
  const impactScore = recommendation.impact === 'high' ? 3 : recommendation.impact === 'medium' ? 2 : 1;
  const effortScore = recommendation.effort === 'low' ? 3 : recommendation.effort === 'medium' ? 2 : 1;

  // Quick wins (high impact, low effort) score highest
  return impactScore * effortScore;
}

/**
 * Get effort level description
 *
 * @param effort - Effort level
 * @returns Human-readable description
 */
export function getEffortDescription(
  effort: 'low' | 'medium' | 'high'
): string {
  switch (effort) {
    case 'low':
      return 'Quick to implement with minimal resources';
    case 'medium':
      return 'Moderate time and resources required';
    case 'high':
      return 'Significant investment of time and resources';
    default:
      return 'Unknown effort level';
  }
}

/**
 * Get impact level description
 *
 * @param impact - Impact level
 * @returns Human-readable description
 */
export function getImpactDescription(
  impact: 'low' | 'medium' | 'high'
): string {
  switch (impact) {
    case 'high':
      return 'Major improvement to guest experience and competitiveness';
    case 'medium':
      return 'Noticeable improvement in specific areas';
    case 'low':
      return 'Incremental enhancement';
    default:
      return 'Unknown impact level';
  }
}

/**
 * Get color class for effort level
 *
 * @param effort - Effort level
 * @returns Tailwind color class
 */
export function getEffortColor(effort: 'low' | 'medium' | 'high'): string {
  switch (effort) {
    case 'low':
      return 'bg-green-100 text-green-800';
    case 'medium':
      return 'bg-yellow-100 text-yellow-800';
    case 'high':
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
}

/**
 * Get color class for impact level
 *
 * @param impact - Impact level
 * @returns Tailwind color class
 */
export function getImpactColor(impact: 'low' | 'medium' | 'high'): string {
  switch (impact) {
    case 'high':
      return 'bg-purple-100 text-purple-800';
    case 'medium':
      return 'bg-blue-100 text-blue-800';
    case 'low':
      return 'bg-gray-100 text-gray-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
}

/**
 * Group recommendations by criterion
 * Useful for displaying recommendations organized by the criteria they address
 *
 * @param recommendations - Array of recommendations
 * @param criteria - Array of criteria for context
 * @returns Map of criterion ID to recommendations
 */
export function groupByCriterion(
  recommendations: Recommendation[],
  criteria: Criterion[]
): Map<string, { criterion: Criterion; recommendations: Recommendation[] }> {
  const grouped = new Map<
    string,
    { criterion: Criterion; recommendations: Recommendation[] }
  >();

  // Initialize map with all criteria
  criteria.forEach((criterion) => {
    grouped.set(criterion.id, {
      criterion,
      recommendations: [],
    });
  });

  // Group recommendations
  recommendations.forEach((recommendation) => {
    const entry = grouped.get(recommendation.criterionId);
    if (entry) {
      entry.recommendations.push(recommendation);
    }
  });

  // Filter out criteria with no recommendations
  criteria.forEach((criterion) => {
    const entry = grouped.get(criterion.id);
    if (entry && entry.recommendations.length === 0) {
      grouped.delete(criterion.id);
    }
  });

  return grouped;
}

/**
 * Phase 1 Migration Notes:
 *
 * In Phase 1, these functions will be enhanced with AI-generated recommendations:
 *
 * - getQuickWins() will call n8n webhook to analyze assessments and generate
 *   contextual quick win recommendations based on hotel's specific situation
 *
 * - getLongTermPlan() will use AI to create strategic roadmap based on
 *   industry trends, competitive analysis, and hotel's current strengths/gaps
 *
 * Current implementation provides structured filtering logic that can be
 * augmented with AI insights in Phase 1.
 */
