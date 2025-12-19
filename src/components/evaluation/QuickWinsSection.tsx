/**
 * QuickWinsSection Component - SP_006
 *
 * Section displaying 3-5 quick win recommendations.
 * Emphasizes low effort, high impact opportunities.
 * Recommendations are sorted by impact score.
 *
 * @see 00_IMPLEMENTATION/SPRINTS/SP_006_Evaluation_System.md
 *
 * Features:
 * - Section header with icon
 * - 3-5 RecommendationCards with quick-win variant
 * - Automatic sorting by impact (high → medium → low)
 * - Emphasis on actionable, immediate improvements
 * - Responsive grid layout
 *
 * @example
 * <QuickWinsSection
 *   recommendations={quickWinRecommendations}
 * />
 */

import * as React from 'react';
import { Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import { RecommendationCard } from './RecommendationCard';
import type { Recommendation } from '@/types/evaluation.types';

interface QuickWinsSectionProps {
  /**
   * Array of quick win recommendations (will be sorted by impact)
   */
  recommendations: Recommendation[];

  /**
   * Additional CSS classes
   */
  className?: string;
}

/**
 * Get numeric value for impact level (for sorting)
 */
const getImpactValue = (impact: 'high' | 'medium' | 'low'): number => {
  switch (impact) {
    case 'high':
      return 3;
    case 'medium':
      return 2;
    case 'low':
      return 1;
  }
};

/**
 * Sort recommendations by impact (high to low)
 */
const sortByImpact = (recommendations: Recommendation[]): Recommendation[] => {
  return [...recommendations].sort((a, b) => {
    return getImpactValue(b.impact) - getImpactValue(a.impact);
  });
};

export const QuickWinsSection: React.FC<QuickWinsSectionProps> = ({
  recommendations,
  className,
}) => {
  // Sort recommendations by impact
  const sortedRecommendations = React.useMemo(() => {
    return sortByImpact(recommendations);
  }, [recommendations]);

  // Show empty state if no recommendations
  if (recommendations.length === 0) {
    return null;
  }

  return (
    <section
      className={cn('space-y-6', className)}
      aria-labelledby="quick-wins-heading"
    >
      {/* Section Header */}
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center w-12 h-12 bg-yellow-400 border-3 border-black rounded-base shadow-[4px_4px_0px_rgba(0,0,0,1)]">
          <Zap className="w-6 h-6 text-black" />
        </div>
        <div>
          <h2
            id="quick-wins-heading"
            className="text-2xl md:text-3xl font-heading font-black text-black"
          >
            Quick Wins
          </h2>
          <p className="text-sm md:text-base text-black mt-0.5">
            Low effort, high impact improvements you can implement right away
          </p>
        </div>
      </div>

      {/* Recommendations Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        {sortedRecommendations.map((recommendation, index) => (
          <RecommendationCard
            key={`quick-win-${recommendation.criterionId}-${index}`}
            recommendation={recommendation}
            variant="quick-win"
          />
        ))}
      </div>

      {/* Summary Note */}
      {sortedRecommendations.length > 0 && (
        <div className="bg-yellow-50 border-3 border-yellow-400 rounded-base p-4 text-sm text-black">
          <p>
            <strong className="text-black font-black">Pro Tip:</strong> Start with high-impact items first to see
            immediate improvements in your online presence.
          </p>
        </div>
      )}
    </section>
  );
};
