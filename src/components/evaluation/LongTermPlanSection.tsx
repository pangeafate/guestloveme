/**
 * LongTermPlanSection Component - SP_006
 *
 * Section displaying 3-5 long-term improvement recommendations.
 * Emphasizes strategic investments with timeline and ROI explanations.
 *
 * @see 00_IMPLEMENTATION/SPRINTS/SP_006_Evaluation_System.md
 *
 * Features:
 * - Section header with icon
 * - 3-5 RecommendationCards with long-term variant
 * - Timeline emphasis for planning
 * - ROI explanations visible inline
 * - Expandable reasoning section
 * - Responsive grid layout
 *
 * @example
 * <LongTermPlanSection
 *   recommendations={longTermRecommendations}
 * />
 */

import * as React from 'react';
import { TrendingUp, Info } from 'lucide-react';
import { cn } from '@/lib/utils';
import { RecommendationCard } from './RecommendationCard';
import type { Recommendation } from '@/types/evaluation.types';

interface LongTermPlanSectionProps {
  /**
   * Array of long-term recommendations
   */
  recommendations: Recommendation[];

  /**
   * Additional CSS classes
   */
  className?: string;
}

/**
 * Individual recommendation with expandable reasoning
 */
const LongTermRecommendationItem: React.FC<{
  recommendation: Recommendation;
  index: number;
}> = ({ recommendation, index }) => {
  const [isReasoningExpanded, setIsReasoningExpanded] = React.useState(false);

  return (
    <div className="space-y-2">
      <RecommendationCard
        recommendation={recommendation}
        variant="long-term"
      />

      {/* ROI/Reasoning Expansion */}
      {recommendation.reasoning && (
        <div className="ml-2 md:ml-4">
          <button
            onClick={() => setIsReasoningExpanded(!isReasoningExpanded)}
            className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-800 font-base font-semibold transition-colors"
            aria-expanded={isReasoningExpanded}
            aria-controls={`reasoning-${index}`}
          >
            <Info className="w-4 h-4" />
            {isReasoningExpanded ? 'Hide' : 'Show'} ROI & Reasoning
          </button>

          {isReasoningExpanded && (
            <div
              id={`reasoning-${index}`}
              className="mt-2 p-4 bg-blue-50 border-2 border-blue-300 rounded-base text-sm text-gray-700 leading-relaxed"
            >
              <p className="font-base">{recommendation.reasoning}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export const LongTermPlanSection: React.FC<LongTermPlanSectionProps> = ({
  recommendations,
  className,
}) => {
  // Show empty state if no recommendations
  if (recommendations.length === 0) {
    return null;
  }

  return (
    <section
      className={cn('space-y-6', className)}
      aria-labelledby="long-term-plan-heading"
    >
      {/* Section Header */}
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center w-12 h-12 bg-blue-400 border-3 border-black rounded-base shadow-[4px_4px_0px_rgba(0,0,0,1)]">
          <TrendingUp className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2
            id="long-term-plan-heading"
            className="text-2xl md:text-3xl font-heading font-bold text-black"
          >
            Long-Term Improvements
          </h2>
          <p className="text-sm md:text-base text-gray-700 mt-0.5">
            Strategic investments that will strengthen your market position over time
          </p>
        </div>
      </div>

      {/* Recommendations List (with expansion) */}
      <div className="space-y-4 md:space-y-6">
        {recommendations.map((recommendation, index) => (
          <LongTermRecommendationItem
            key={`long-term-${recommendation.criterionId}-${index}`}
            recommendation={recommendation}
            index={index}
          />
        ))}
      </div>

      {/* Summary Note */}
      {recommendations.length > 0 && (
        <div className="bg-blue-50 border-2 border-blue-400 rounded-base p-4 text-sm text-gray-700">
          <p>
            <strong className="text-black">Planning Tip:</strong> Long-term improvements require more
            resources but deliver sustainable competitive advantages. Consider budgeting and scheduling
            these strategically.
          </p>
        </div>
      )}
    </section>
  );
};
