/**
 * CriterionCard Component - SP_004
 *
 * Display individual criterion with name, description, importance badge.
 * Uses neobrutalism styling with 3px border and 4px shadow.
 *
 * @see 00_IMPLEMENTATION/SPRINTS/SP_004_Criteria_Management.md
 * @see DESIGN_GUIDELINES.md - Card Component Pattern
 *
 * Design Specifications:
 * - Icon (emoji) at start of title
 * - Criterion name in bold (text-lg)
 * - ImportanceLevelBadge in top-right corner
 * - Description in gray text (text-base)
 * - Category label at bottom (text-sm, muted)
 * - Neobrutalism card: 3px border, 4px shadow
 * - Hover effect: slight lift (Phase 1: will be clickable for edit)
 *
 * @example
 * <CriterionCard
 *   criterion={{
 *     id: 'conf-001',
 *     name: 'Large Conference Rooms',
 *     description: 'Availability of multiple conference spaces...',
 *     importance: 'high',
 *     importanceScore: 9,
 *     category: 'facilities',
 *     icon: '📍'
 *   }}
 *   showCategory={true}
 * />
 */

import * as React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { ImportanceLevelBadge } from './ImportanceLevelBadge';
import type { Criterion } from '@/types/criteria.types';

interface CriterionCardProps {
  /**
   * Criterion object with all details
   */
  criterion: Criterion;

  /**
   * Optional click handler for Phase 1 edit functionality
   */
  onClick?: () => void;

  /**
   * Whether to show the category label at bottom
   * @default true
   */
  showCategory?: boolean;

  /**
   * Additional CSS classes
   */
  className?: string;
}

/**
 * Get formatted category name with proper capitalization
 */
const formatCategoryName = (category: string): string => {
  return category
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

export const CriterionCard: React.FC<CriterionCardProps> = ({
  criterion,
  onClick,
  showCategory = true,
  className,
}) => {
  const isClickable = !!onClick;

  return (
    <motion.div
      whileHover={isClickable ? { y: -2 } : undefined}
      transition={{ duration: 0.2 }}
      onClick={onClick}
      className={cn(
        'relative',
        'bg-white',
        'border-3 border-black',
        'rounded-base',
        'shadow-[4px_4px_0px_rgba(0,0,0,1)]',
        'p-4 md:p-6',
        'flex flex-col gap-3',
        isClickable && 'cursor-pointer hover:shadow-[6px_6px_0px_rgba(0,0,0,1)]',
        className
      )}
      role={isClickable ? 'button' : 'article'}
      tabIndex={isClickable ? 0 : undefined}
      aria-label={`${criterion.name}: ${criterion.description}`}
    >
      {/* Header with Title and Badge */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <h3 className="text-lg md:text-xl font-heading font-bold text-black flex items-center gap-2 flex-wrap">
            {criterion.icon && (
              <span className="text-2xl flex-shrink-0" role="img" aria-hidden="true">
                {criterion.icon}
              </span>
            )}
            <span className="break-words">{criterion.name}</span>
          </h3>
        </div>

        {/* Importance Badge */}
        <div className="flex-shrink-0">
          <ImportanceLevelBadge
            importance={criterion.importance}
            importanceScore={criterion.importanceScore}
            size="small"
          />
        </div>
      </div>

      {/* Description */}
      <p className="text-base text-gray-700 leading-relaxed">
        {criterion.description}
      </p>

      {/* Category Label (optional) */}
      {showCategory && (
        <div className="mt-1">
          <span className="text-sm text-gray-600 font-base">
            Category: <span className="font-semibold">{formatCategoryName(criterion.category)}</span>
          </span>
        </div>
      )}
    </motion.div>
  );
};
