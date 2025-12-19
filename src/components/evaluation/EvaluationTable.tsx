/**
 * EvaluationTable Component - SP_006
 *
 * Single-hotel evaluation table matching VerticalBarChart structure
 * Displays criteria on the left, single hotel assessment on the right
 *
 * Features:
 * - Criteria on vertical axis with accordion categories
 * - Single hotel column for assessments
 * - Assessment icons: ⭐ Great / ✓ OK / ⚠ Needs Improvement / ? No Evidence
 * - Category sections with color-coded borders
 * - Clickable cells to view full assessment details
 * - Responsive design matching VerticalBarChart
 * - Rotated hotel name watermark
 *
 * Structure matches VerticalBarChart.tsx from donor codebase
 *
 * @see 00 MIGRATION/GuestLoveMe_VISION.md - Section 6: Criteria Evaluation Matrix
 * @see VerticalBarChart.tsx - Design donor
 *
 * @example
 * <EvaluationTable
 *   hotel={hotel}
 *   category={category}
 *   assessments={assessments}
 *   criteria={criteria}
 *   onViewDetails={(assessment) => console.log(assessment)}
 * />
 */

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronRight, Star, Check, AlertTriangle, HelpCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { SignalAntenna } from '@/components/common/SignalAntenna';
import type { Assessment, AssessmentLevel } from '@/types/evaluation.types';
import type { Criterion } from '@/types/criteria.types';
import type { Hotel } from '@/types/hotel.types';
import type { Category } from '@/types/category.types';

interface EvaluationTableProps {
  /** Hotel being evaluated */
  hotel: Hotel;

  /** Category being evaluated */
  category: Category;

  /** All assessments for this hotel and category */
  assessments: Assessment[];

  /** All criteria for labeling */
  criteria: Criterion[];

  /** Handler for viewing full details (opens modal) */
  onViewDetails?: (assessment: Assessment) => void;

  /** Additional CSS classes */
  className?: string;
}

/**
 * Group criteria by category
 */
const groupCriteriaByCategory = (
  criteria: Criterion[],
  assessments: Assessment[]
): Record<string, { criterion: Criterion; assessment?: Assessment }[]> => {
  const groups: Record<string, { criterion: Criterion; assessment?: Assessment }[]> = {};

  criteria.forEach((criterion) => {
    const category = criterion.category || 'Other';
    const assessment = assessments.find((a) => a.criterionId === criterion.id);

    if (!groups[category]) {
      groups[category] = [];
    }

    groups[category].push({ criterion, assessment });
  });

  return groups;
};

/**
 * Get category colors matching VerticalBarChart - Neobrutalism version
 */
const getCategoryColors = (category: string) => {
  const normalized = category.toLowerCase();

  if (normalized.includes('facility') || normalized.includes('facilities') || normalized.includes('feature')) {
    return {
      border: 'border-l-4 border-l-indigo-500',
      bg: 'bg-indigo-100',
      text: 'text-black',
      headerBg: 'bg-indigo-100',
      accent: 'bg-indigo-500',
    };
  }

  if (normalized.includes('service') || normalized.includes('services') || normalized.includes('technical')) {
    return {
      border: 'border-l-4 border-l-violet-500',
      bg: 'bg-violet-100',
      text: 'text-black',
      headerBg: 'bg-violet-100',
      accent: 'bg-violet-500',
    };
  }

  if (normalized.includes('tech') || normalized.includes('technology') || normalized.includes('business')) {
    return {
      border: 'border-l-4 border-l-teal-500',
      bg: 'bg-teal-100',
      text: 'text-black',
      headerBg: 'bg-teal-100',
      accent: 'bg-teal-500',
    };
  }

  if (normalized.includes('location') || normalized.includes('compliance')) {
    return {
      border: 'border-l-4 border-l-amber-500',
      bg: 'bg-amber-100',
      text: 'text-black',
      headerBg: 'bg-amber-100',
      accent: 'bg-amber-500',
    };
  }

  return {
    border: 'border-l-4 border-l-slate-500',
    bg: 'bg-slate-100',
    text: 'text-black',
    headerBg: 'bg-slate-100',
    accent: 'bg-slate-500',
  };
};

/**
 * Format category name for display
 */
const formatCategoryName = (category: string): string => {
  return category
    .split(/[-_]/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

/**
 * Render assessment icon - Neobrutalism design
 * Bold circular backgrounds with thick black borders and shadows
 */
const renderAssessmentIcon = (
  level: AssessmentLevel,
  criterionIndex: number
): React.ReactNode => {
  const baseDelay = criterionIndex * 0.05;

  switch (level) {
    case 'great':
      return (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -30 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.4, delay: baseDelay }}
          className="flex items-center justify-center h-full"
        >
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-yellow-400 border-3 border-black flex items-center justify-center">
            <Star className="h-4 w-4 sm:h-5 sm:w-5 text-yellow-900 fill-yellow-900" />
          </div>
        </motion.div>
      );

    case 'ok':
      return (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: baseDelay }}
          className="flex items-center justify-center h-full"
        >
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-green-400 border-3 border-black flex items-center justify-center">
            <Check className="h-4 w-4 sm:h-5 sm:w-5 text-green-900" />
          </div>
        </motion.div>
      );

    case 'needs_improvement':
      return (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: baseDelay }}
          className="flex items-center justify-center h-full"
        >
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-orange-400 border-3 border-black flex items-center justify-center">
            <AlertTriangle className="h-4 w-4 sm:h-5 sm:w-5 text-orange-900" />
          </div>
        </motion.div>
      );

    case 'no_evidence':
      return (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: baseDelay }}
          className="flex items-center justify-center h-full"
        >
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gray-300 border-3 border-black flex items-center justify-center">
            <HelpCircle className="h-4 w-4 sm:h-5 sm:w-5 text-gray-700" />
          </div>
        </motion.div>
      );
  }
};

export const EvaluationTable: React.FC<EvaluationTableProps> = ({
  hotel,
  category,
  assessments,
  criteria,
  onViewDetails,
  className,
}) => {
  // Group criteria by category
  const groupedCriteria = React.useMemo(
    () => groupCriteriaByCategory(criteria, assessments),
    [criteria, assessments]
  );

  // Accordion state - all sections expanded by default
  const [expandedSections, setExpandedSections] = React.useState<Set<string>>(
    new Set(Object.keys(groupedCriteria))
  );

  const toggleSection = (category: string) => {
    setExpandedSections((prev) => {
      const next = new Set(prev);
      if (next.has(category)) {
        next.delete(category);
      } else {
        next.add(category);
      }
      return next;
    });
  };

  // Sort categories for consistent display
  const sortedCategories = React.useMemo(
    () => Object.keys(groupedCriteria).sort(),
    [groupedCriteria]
  );

  // Calculate counts
  const totalHighPriority = criteria.filter((c) => c.importance === 'high').length;

  return (
    <div className={cn('bg-white rounded-sm border-4 border-black shadow-[6px_6px_0px_black] overflow-hidden', className)}>
      {/* Header: Evaluation Criteria */}
      <div className="bg-yellow-400 border-b-4 border-black px-4 sm:px-6 py-3 sm:py-4">
        <div className="flex items-stretch gap-2 sm:gap-3">
          {/* Title section */}
          <div className="flex-shrink-0 w-40 xs:w-44 sm:w-52 lg:w-60">
            <h3 className="text-base sm:text-lg font-black text-black">
              Evaluation Criteria ({criteria.length})
            </h3>
            <p className="text-xs text-black font-bold mt-0.5">
              {totalHighPriority} High Priority
            </p>
          </div>

          {/* Hotel column header */}
          <div className="flex-1 flex items-center justify-center">
            <div className="bg-white border-3 border-black rounded-sm shadow-[3px_3px_0px_black] px-4 py-2 min-w-[200px]">
              <div className="text-center">
                <h4 className="text-sm sm:text-base font-black text-black">
                  {hotel.fullName}
                </h4>
                <p className="text-xs text-black font-bold">
                  {hotel.address.city}, {hotel.address.state}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Accordion Sections by Category */}
      <div className="divide-y-4 divide-black">
        {sortedCategories.map((categoryName) => {
          const items = groupedCriteria[categoryName] || [];
          const isExpanded = expandedSections.has(categoryName);
          const categoryColors = getCategoryColors(categoryName);

          // Count by importance
          const highCount = items.filter((item) => item.criterion.importance === 'high').length;
          const mediumCount = items.filter((item) => item.criterion.importance === 'medium').length;
          const lowCount = items.filter((item) => item.criterion.importance === 'low').length;

          return (
            <div key={categoryName} className={categoryColors.border}>
              {/* Accordion Header */}
              <button
                onClick={() => toggleSection(categoryName)}
                className={`w-full ${categoryColors.bg} hover:bg-gray-50 transition-colors px-4 sm:px-6 py-3 flex items-center justify-between`}
              >
                <div className="flex items-center gap-2">
                  {isExpanded ? (
                    <ChevronDown className="h-5 w-5 text-black" />
                  ) : (
                    <ChevronRight className="h-5 w-5 text-black" />
                  )}
                  <h4 className={`text-sm sm:text-base font-bold ${categoryColors.text}`}>
                    {formatCategoryName(categoryName)}
                  </h4>
                  <span className="text-xs text-black font-bold">
                    {items.length} - {highCount} High, {mediumCount} Medium, {lowCount} Low
                  </span>
                </div>
              </button>

              {/* Accordion Content */}
              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="p-3 sm:p-4 space-y-3 bg-white relative">
                      {/* Rotated Hotel Name Watermark */}
                      {/* <div
                        className="absolute top-0 bottom-0 pointer-events-none flex gap-2 sm:gap-3"
                        style={{ left: '0.75rem', right: '0.75rem' }}
                      >
                        <div className="flex-shrink-0 w-40 xs:w-44 sm:w-52 lg:w-60" />
                        <div className="flex-1 flex items-start justify-center pt-6 sm:pt-8 overflow-visible">
                          <span
                            style={{
                              color: '#000000',
                              writingMode: 'vertical-rl',
                            }}
                            className="text-base xs:text-lg sm:text-xl md:text-2xl font-black opacity-[0.12] whitespace-nowrap [transform:rotate(180deg)_translateX(-70%)] md:[transform:rotate(180deg)_translateX(-90%)]"
                          >
                            {hotel.fullName}
                          </span>
                        </div>
                      </div> */}

                      {/* Criterion Rows */}
                      {items.map(({ criterion, assessment }, criterionIndex) => (
                        <motion.div
                          key={criterion.id}
                          className="flex items-stretch gap-2 sm:gap-3"
                        >
                          {/* Left: Criterion Card */}
                          <div
                            className="flex-shrink-0 w-40 xs:w-44 sm:w-52 lg:w-60 bg-white hover:bg-gray-50 border-3 border-black rounded-sm px-2 xs:px-3 sm:px-4 py-2 sm:py-3 transition-colors group cursor-pointer"
                            onClick={() => assessment && onViewDetails?.(assessment)}
                            role="button"
                            tabIndex={0}
                          >
                            <div className="flex flex-col gap-1.5 sm:gap-2">
                              {/* Header: Name + Icons */}
                              <div className="flex items-start justify-between gap-1.5">
                                <h5 className="text-[11px] xs:text-xs sm:text-sm font-bold text-black text-left flex-1 line-clamp-2 leading-tight">
                                  {criterion.name}
                                </h5>

                                <div className="flex items-center gap-0.5 sm:gap-1 flex-shrink-0">
                                  {/* Signal Antenna */}
                                  <SignalAntenna importance={criterion.importance} />
                                </div>
                              </div>

                              {/* Description */}
                              {criterion.description && (
                                <p className="text-[9px] xs:text-[10px] sm:text-xs text-gray-700 text-left line-clamp-2 leading-relaxed">
                                  {criterion.description}
                                </p>
                              )}
                            </div>
                          </div>

                          {/* Right: Hotel Assessment Cell */}
                          <div className="flex-1 flex items-center justify-center min-h-[40px] xs:min-h-[50px] sm:min-h-[60px]">
                            <div
                              className={cn(
                                'w-full h-8 xs:h-9 sm:h-10 flex items-center justify-center',
                                assessment && onViewDetails
                                  ? 'cursor-pointer hover:bg-gray-100 rounded-sm transition-colors'
                                  : ''
                              )}
                              onClick={() => assessment && onViewDetails?.(assessment)}
                              title={assessment ? 'Click to view details' : undefined}
                            >
                              {assessment ? (
                                renderAssessmentIcon(assessment.level, criterionIndex)
                              ) : (
                                <motion.div
                                  initial={{ opacity: 0, scale: 0.8 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  transition={{ duration: 0.3, delay: criterionIndex * 0.05 }}
                                  className="flex items-center justify-center h-full"
                                >
                                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gray-300 border-3 border-black flex items-center justify-center">
                                    <HelpCircle className="h-4 w-4 sm:h-5 sm:w-5 text-gray-700" />
                                  </div>
                                </motion.div>
                              )}
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Bottom Legend - Assessment Levels */}
      <div className="border-t-4 border-black bg-white px-3 sm:px-6 py-2 sm:py-3">
        <div className="flex gap-2 xs:gap-3 sm:gap-4 justify-center flex-wrap">
          <div className="flex items-center gap-1 xs:gap-1.5 sm:gap-2">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-yellow-400 border-3 border-black flex items-center justify-center">
              <Star className="h-4 w-4 sm:h-5 sm:w-5 text-yellow-900 fill-yellow-900" />
            </div>
            <span className="text-[9px] xs:text-[10px] sm:text-xs font-bold text-black">
              Great
            </span>
          </div>
          <div className="flex items-center gap-1 xs:gap-1.5 sm:gap-2">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-green-400 border-3 border-black flex items-center justify-center">
              <Check className="h-4 w-4 sm:h-5 sm:w-5 text-green-900" />
            </div>
            <span className="text-[9px] xs:text-[10px] sm:text-xs font-bold text-black">
              OK
            </span>
          </div>
          <div className="flex items-center gap-1 xs:gap-1.5 sm:gap-2">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-orange-400 border-3 border-black flex items-center justify-center">
              <AlertTriangle className="h-4 w-4 sm:h-5 sm:w-5 text-orange-900" />
            </div>
            <span className="text-[9px] xs:text-[10px] sm:text-xs font-bold text-black">
              Needs Improvement
            </span>
          </div>
          <div className="flex items-center gap-1 xs:gap-1.5 sm:gap-2">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gray-300 border-3 border-black flex items-center justify-center">
              <HelpCircle className="h-4 w-4 sm:h-5 sm:w-5 text-gray-700" />
            </div>
            <span className="text-[9px] xs:text-[10px] sm:text-xs font-bold text-black">
              No Evidence
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
