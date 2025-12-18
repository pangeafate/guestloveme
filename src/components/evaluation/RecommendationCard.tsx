/**
 * RecommendationCard Component - SP_006
 *
 * Display individual recommendation with title, action, impact, effort, and timeline.
 * Uses neobrutalism styling with variant-specific accents.
 *
 * @see 00_IMPLEMENTATION/SPRINTS/SP_006_Evaluation_System.md
 * @see DESIGN_GUIDELINES.md - Card Component Pattern
 *
 * Design Specifications:
 * - Title in bold (text-lg)
 * - Action description in regular text
 * - Impact and Effort badges (colored)
 * - Timeline indicator
 * - Variant-specific styling: quick-win (yellow accent), long-term (blue accent)
 * - Future: "Mark as Done" button
 * - Neobrutalism card: 3px border, 4px shadow
 *
 * @example
 * <RecommendationCard
 *   recommendation={{
 *     title: 'Add Conference Room Photos',
 *     action: 'Upload high-quality photos of conference spaces to website',
 *     impact: 'high',
 *     effort: 'low',
 *     timeline: '1-2 days'
 *   }}
 *   variant="quick-win"
 * />
 */

import * as React from 'react';
import { motion } from 'framer-motion';
import { Zap, TrendingUp, Calendar, Target } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Recommendation } from '@/types/evaluation.types';

interface RecommendationCardProps {
  /**
   * Recommendation object with all details
   */
  recommendation: Recommendation;

  /**
   * Visual variant affecting styling
   * - quick-win: Yellow/gold accent for low-effort, high-impact
   * - long-term: Blue accent for strategic improvements
   */
  variant: 'quick-win' | 'long-term';

  /**
   * Additional CSS classes
   */
  className?: string;
}

/**
 * Get badge styles based on impact level
 */
const getImpactStyles = (impact: 'high' | 'medium' | 'low') => {
  switch (impact) {
    case 'high':
      return {
        bg: 'bg-red-500',
        border: 'border-red-700',
        text: 'text-white',
        label: 'HIGH IMPACT',
      };
    case 'medium':
      return {
        bg: 'bg-yellow-400',
        border: 'border-yellow-600',
        text: 'text-black',
        label: 'MED IMPACT',
      };
    case 'low':
      return {
        bg: 'bg-green-500',
        border: 'border-green-700',
        text: 'text-white',
        label: 'LOW IMPACT',
      };
  }
};

/**
 * Get badge styles based on effort level
 */
const getEffortStyles = (effort: 'high' | 'medium' | 'low') => {
  switch (effort) {
    case 'low':
      return {
        bg: 'bg-green-500',
        border: 'border-green-700',
        text: 'text-white',
        label: 'LOW EFFORT',
      };
    case 'medium':
      return {
        bg: 'bg-yellow-400',
        border: 'border-yellow-600',
        text: 'text-black',
        label: 'MED EFFORT',
      };
    case 'high':
      return {
        bg: 'bg-red-500',
        border: 'border-red-700',
        text: 'text-white',
        label: 'HIGH EFFORT',
      };
  }
};

/**
 * Get variant-specific styling
 */
const getVariantStyles = (variant: 'quick-win' | 'long-term') => {
  switch (variant) {
    case 'quick-win':
      return {
        accentBg: 'bg-yellow-50',
        borderColor: 'border-yellow-600',
        icon: <Zap className="w-5 h-5 text-yellow-600" />,
      };
    case 'long-term':
      return {
        accentBg: 'bg-blue-50',
        borderColor: 'border-blue-600',
        icon: <TrendingUp className="w-5 h-5 text-blue-600" />,
      };
  }
};

export const RecommendationCard: React.FC<RecommendationCardProps> = ({
  recommendation,
  variant,
  className,
}) => {
  const impactStyles = getImpactStyles(recommendation.impact);
  const effortStyles = getEffortStyles(recommendation.effort);
  const variantStyles = getVariantStyles(variant);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={cn(
        'relative',
        'bg-white',
        'border-3 border-black',
        'rounded-base',
        'shadow-[4px_4px_0px_rgba(0,0,0,1)]',
        'p-4 md:p-6',
        'flex flex-col gap-4',
        className
      )}
      role="article"
      aria-label={`Recommendation: ${recommendation.title}`}
    >
      {/* Variant Accent Strip */}
      <div
        className={cn(
          'absolute top-0 left-0 right-0 h-2',
          'rounded-t-base',
          variantStyles.accentBg,
          'border-b-2',
          variantStyles.borderColor
        )}
        aria-hidden="true"
      />

      {/* Header with Icon and Title */}
      <div className="flex items-start gap-3 mt-2">
        <div className="flex-shrink-0 mt-1">{variantStyles.icon}</div>
        <div className="flex-1 min-w-0">
          <h3 className="text-lg md:text-xl font-heading font-bold text-black break-words">
            {recommendation.title}
          </h3>
        </div>
      </div>

      {/* Action Description */}
      <div className="flex items-start gap-2">
        <Target className="w-4 h-4 text-gray-600 flex-shrink-0 mt-1" />
        <p className="text-base text-gray-700 leading-relaxed flex-1">
          {recommendation.action}
        </p>
      </div>

      {/* Badges Row: Impact and Effort */}
      <div className="flex flex-wrap gap-2">
        {/* Impact Badge */}
        <div
          className={cn(
            'inline-flex items-center justify-center',
            'px-3 py-1',
            'rounded-base',
            'border-2',
            'text-xs font-base font-bold uppercase',
            impactStyles.bg,
            impactStyles.border,
            impactStyles.text
          )}
          role="status"
          aria-label={`Impact: ${recommendation.impact}`}
        >
          {impactStyles.label}
        </div>

        {/* Effort Badge */}
        <div
          className={cn(
            'inline-flex items-center justify-center',
            'px-3 py-1',
            'rounded-base',
            'border-2',
            'text-xs font-base font-bold uppercase',
            effortStyles.bg,
            effortStyles.border,
            effortStyles.text
          )}
          role="status"
          aria-label={`Effort: ${recommendation.effort}`}
        >
          {effortStyles.label}
        </div>
      </div>

      {/* Timeline */}
      <div className="flex items-center gap-2 text-sm text-gray-600">
        <Calendar className="w-4 h-4" />
        <span className="font-base">
          Timeline: <span className="font-semibold text-black">{recommendation.timeline}</span>
        </span>
      </div>

      {/* Future: Mark as Done Button
      <div className="pt-2 border-t border-gray-200">
        <Button variant="secondary" size="small" fullWidth>
          Mark as Done
        </Button>
      </div>
      */}
    </motion.div>
  );
};
