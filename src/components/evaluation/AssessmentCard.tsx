/**
 * AssessmentCard Component - SP_006
 *
 * Display individual criterion assessment with expandable evidence details.
 * Uses neobrutalism styling with 3px border and 4px shadow.
 *
 * @see 00 MIGRATION/GuestLoveMe_VISION.md - Section 6: Criteria Evaluation Matrix
 * @see DESIGN_GUIDELINES.md - Card Component Pattern
 *
 * Design Specifications:
 * - Criterion name in bold (text-lg)
 * - AssessmentIcon prominently displayed
 * - Score displayed (1-4 scale or 0-100)
 * - Summary text in gray
 * - Click to expand/collapse evidence section
 * - Neobrutalism card: 3px border, 4px shadow
 * - Smooth animation for expansion
 *
 * @example
 * <AssessmentCard
 *   assessment={{
 *     criterionId: 'conf-001',
 *     criterionName: 'Large Conference Rooms',
 *     level: 'great',
 *     score: 95,
 *     summary: 'Hotel website clearly advertises 15 meeting rooms',
 *     evidence: [...],
 *     synthesis: 'Excellent variety of meeting spaces...'
 *   }}
 * />
 */

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';
import { AssessmentIcon } from './AssessmentIcon';
import type { Assessment } from '@/types/evaluation.types';
import type { Criterion } from '@/types/criteria.types';

interface AssessmentCardProps {
  /**
   * Assessment data
   */
  assessment: Assessment;

  /**
   * Criterion data for display
   */
  criterion: Criterion;

  /**
   * Click handler for viewing full details (opens modal)
   */
  onViewDetails?: () => void;

  /**
   * Additional CSS classes
   */
  className?: string;

  /**
   * Whether the card starts expanded
   * @default false
   */
  defaultExpanded?: boolean;
}

export const AssessmentCard: React.FC<AssessmentCardProps> = ({
  assessment,
  criterion,
  onViewDetails,
  className,
  defaultExpanded = false,
}) => {
  const [isExpanded, setIsExpanded] = React.useState(defaultExpanded);

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  // Get score display (convert 0-100 to 1-4 if needed)
  const displayScore = assessment.score > 4
    ? assessment.score
    : assessment.score.toFixed(1);

  return (
    <motion.div
      layout
      className={cn(
        'bg-white',
        'border-3 border-black',
        'rounded-base',
        'shadow-[4px_4px_0px_rgba(0,0,0,1)]',
        'overflow-hidden',
        'transition-shadow duration-200',
        'hover:shadow-[6px_6px_0px_rgba(0,0,0,1)]',
        className
      )}
    >
      {/* Card Header - Always Visible */}
      <button
        onClick={toggleExpanded}
        className="w-full p-4 md:p-6 flex items-start gap-4 text-left hover:bg-gray-50 transition-colors"
        aria-expanded={isExpanded}
        aria-label={`${criterion.name}: ${assessment.summary}`}
      >
        {/* Assessment Icon */}
        <div className="flex-shrink-0 pt-1">
          <AssessmentIcon
            level={assessment.level}
            size="large"
            showBackground
          />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Criterion Name and Score */}
          <div className="flex items-start justify-between gap-3 mb-2">
            <h3 className="text-lg md:text-xl font-heading font-bold text-black">
              {criterion.name}
            </h3>
            <div className="flex-shrink-0 text-lg font-heading font-bold text-black">
              {displayScore > 4 ? `${displayScore}/100` : `${displayScore}/4`}
            </div>
          </div>

          {/* Summary */}
          <p className="text-sm md:text-base text-gray-700 leading-relaxed">
            {assessment.summary}
          </p>

          {/* Evidence count hint */}
          {assessment.evidence.length > 0 && (
            <p className="text-xs text-gray-500 mt-2">
              {assessment.evidence.length} evidence source{assessment.evidence.length !== 1 ? 's' : ''} found
            </p>
          )}
        </div>

        {/* Expand/Collapse Icon */}
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="flex-shrink-0"
        >
          <ChevronDown className="w-5 h-5 text-gray-600" />
        </motion.div>
      </button>

      {/* Expandable Evidence Section */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <div className="border-t-2 border-black bg-gray-50 p-4 md:p-6">
              {/* Synthesis */}
              <div className="mb-4">
                <h4 className="text-sm font-heading font-bold text-black mb-2">
                  Analysis
                </h4>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {assessment.synthesis}
                </p>
              </div>

              {/* Evidence Sources */}
              {assessment.evidence.length > 0 && (
                <div>
                  <h4 className="text-sm font-heading font-bold text-black mb-3">
                    Evidence Sources
                  </h4>
                  <div className="space-y-3">
                    {assessment.evidence.map((evidence, index) => (
                      <div
                        key={index}
                        className="bg-white border-2 border-black rounded-base p-3"
                      >
                        {/* Source Name */}
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <p className="text-sm font-semibold text-black">
                            {evidence.source}
                          </p>
                          {evidence.url && (
                            <a
                              href={evidence.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex-shrink-0 text-accent-blue hover:underline"
                              aria-label={`Open ${evidence.source} in new tab`}
                            >
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          )}
                        </div>

                        {/* Excerpt */}
                        <p className="text-xs text-gray-600 italic mb-2">
                          "{evidence.excerpt}"
                        </p>

                        {/* Relevance */}
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-accent-blue"
                              style={{ width: `${evidence.relevance * 100}%` }}
                            />
                          </div>
                          <span className="text-xs text-gray-500">
                            {Math.round(evidence.relevance * 100)}%
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* View Full Details Button (if handler provided) */}
              {onViewDetails && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onViewDetails();
                  }}
                  className="mt-4 w-full py-2 px-4 bg-white border-2 border-black rounded-base font-base font-semibold hover:bg-gray-100 transition-colors"
                >
                  View Full Details
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
