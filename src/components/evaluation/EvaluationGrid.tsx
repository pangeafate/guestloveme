/**
 * EvaluationGrid Component - SP_006
 *
 * Grid layout for displaying assessment cards with responsive columns.
 * Supports grouping by assessment level or category.
 *
 * @see 00 MIGRATION/GuestLoveMe_VISION.md - Section 6: Criteria Evaluation Matrix
 * @see DESIGN_GUIDELINES.md - Responsive Grid Patterns
 *
 * Design Specifications:
 * - Responsive layout: 1 column mobile, 2 columns tablet, 3 columns desktop
 * - Toggle between grouping by assessment level or category
 * - Smooth animations for layout changes
 * - Section headers for groups
 * - Gap spacing: 4 (16px) on mobile, 6 (24px) on desktop
 *
 * @example
 * <EvaluationGrid
 *   assessments={assessments}
 *   groupBy="level"
 *   onViewDetails={(assessment) => console.log(assessment)}
 * />
 */

import * as React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { AssessmentCard } from './AssessmentCard';
import type { Assessment, AssessmentLevel } from '@/types/evaluation.types';

interface EvaluationGridProps {
  /**
   * Array of assessments to display
   */
  assessments: Assessment[];

  /**
   * Grouping strategy
   * @default 'none'
   */
  groupBy?: 'none' | 'level' | 'category';

  /**
   * Handler for viewing full details (opens modal)
   */
  onViewDetails?: (assessment: Assessment) => void;

  /**
   * Additional CSS classes
   */
  className?: string;
}

/**
 * Group assessments by assessment level
 */
const groupByLevel = (assessments: Assessment[]) => {
  const groups: Record<AssessmentLevel, Assessment[]> = {
    great: [],
    ok: [],
    needs_improvement: [],
    no_evidence: [],
  };

  assessments.forEach((assessment) => {
    groups[assessment.level].push(assessment);
  });

  return groups;
};

/**
 * Group assessments by category
 */
const groupByCategory = (assessments: Assessment[]) => {
  const groups: Record<string, Assessment[]> = {};

  assessments.forEach((assessment) => {
    // Extract category from criterionId (e.g., "facilities-001" -> "facilities")
    // Or use a category field if available in the future
    const category = assessment.criterionId.split('-')[0] || 'other';

    if (!groups[category]) {
      groups[category] = [];
    }
    groups[category].push(assessment);
  });

  return groups;
};

/**
 * Get display label for assessment level
 */
const getLevelLabel = (level: AssessmentLevel): string => {
  switch (level) {
    case 'great':
      return 'Great Performance';
    case 'ok':
      return 'OK Performance';
    case 'needs_improvement':
      return 'Needs Improvement';
    case 'no_evidence':
      return 'No Evidence Found';
  }
};

/**
 * Format category name for display
 */
const formatCategoryName = (category: string): string => {
  return category
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

/**
 * Group section header component
 */
const GroupHeader: React.FC<{ title: string; count: number }> = ({ title, count }) => (
  <div className="col-span-full mb-4">
    <h2 className="text-xl md:text-2xl font-heading font-bold text-black">
      {title}
      <span className="ml-2 text-base text-gray-600">({count})</span>
    </h2>
    <div className="mt-2 h-1 w-16 bg-black" />
  </div>
);

export const EvaluationGrid: React.FC<EvaluationGridProps> = ({
  assessments,
  groupBy = 'none',
  onViewDetails,
  className,
}) => {
  // Render ungrouped grid
  if (groupBy === 'none') {
    return (
      <div
        className={cn(
          'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
          'gap-4 md:gap-6',
          className
        )}
      >
        {assessments.map((assessment) => (
          <AssessmentCard
            key={assessment.criterionId}
            assessment={assessment}
            onViewDetails={onViewDetails ? () => onViewDetails(assessment) : undefined}
          />
        ))}
      </div>
    );
  }

  // Render grouped by level
  if (groupBy === 'level') {
    const grouped = groupByLevel(assessments);
    const levels: AssessmentLevel[] = ['great', 'ok', 'needs_improvement', 'no_evidence'];

    return (
      <div className={cn('space-y-8', className)}>
        {levels.map((level) => {
          const items = grouped[level];
          if (items.length === 0) return null;

          return (
            <motion.div
              key={level}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                <GroupHeader title={getLevelLabel(level)} count={items.length} />
                {items.map((assessment) => (
                  <AssessmentCard
                    key={assessment.criterionId}
                    assessment={assessment}
                    onViewDetails={onViewDetails ? () => onViewDetails(assessment) : undefined}
                  />
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    );
  }

  // Render grouped by category
  if (groupBy === 'category') {
    const grouped = groupByCategory(assessments);
    const categories = Object.keys(grouped).sort();

    return (
      <div className={cn('space-y-8', className)}>
        {categories.map((category) => {
          const items = grouped[category];

          return (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                <GroupHeader title={formatCategoryName(category)} count={items.length} />
                {items.map((assessment) => (
                  <AssessmentCard
                    key={assessment.criterionId}
                    assessment={assessment}
                    onViewDetails={onViewDetails ? () => onViewDetails(assessment) : undefined}
                  />
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    );
  }

  return null;
};
