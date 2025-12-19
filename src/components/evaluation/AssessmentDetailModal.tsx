/**
 * AssessmentDetailModal Component - SP_006
 *
 * Modal/drawer displaying full assessment details with evidence cards.
 * Shows synthesis explanation, evidence sources with URLs and excerpts.
 *
 * @see 00 MIGRATION/GuestLoveMe_VISION.md - Section 6: Criteria Evaluation Matrix
 * @see DESIGN_GUIDELINES.md - Modal Patterns
 *
 * Design Specifications:
 * - Full-screen modal on mobile, drawer on desktop
 * - Close button (X) in top-right corner
 * - Criterion name and assessment icon at top
 * - Synthesis explanation section
 * - Evidence cards with sources, URLs, excerpts, relevance scores
 * - Neobrutalism styling: 2px borders, shadows
 * - Smooth slide-in animation
 * - Backdrop overlay with blur effect
 *
 * @example
 * <AssessmentDetailModal
 *   isOpen={isOpen}
 *   onClose={() => setIsOpen(false)}
 *   assessment={selectedAssessment}
 *   criterion={criterion}
 * />
 */

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';
import { AssessmentIcon } from './AssessmentIcon';
import type { Assessment } from '@/types/evaluation.types';
import type { Criterion } from '@/types/criteria.types';

interface AssessmentDetailModalProps {
  /**
   * Whether the modal is open
   */
  isOpen: boolean;

  /**
   * Close handler
   */
  onClose: () => void;

  /**
   * Assessment data to display
   */
  assessment: Assessment | null;

  /**
   * Criterion data for display
   */
  criterion: Criterion | null;
}

export const AssessmentDetailModal: React.FC<AssessmentDetailModalProps> = ({
  isOpen,
  onClose,
  assessment,
  criterion,
}) => {
  // Close on escape key
  React.useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  // Prevent scroll when modal is open
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!assessment || !criterion) {
    return null;
  }

  // Get score display
  const displayScore = assessment.score > 4
    ? assessment.score
    : assessment.score.toFixed(1);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Modal Container */}
          <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-4">
            <motion.div
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: '100%', opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className={cn(
                'w-full max-w-3xl',
                'max-h-[90vh] md:max-h-[85vh]',
                'bg-white',
                'border-4 border-black',
                'md:rounded-base',
                'shadow-[8px_8px_0px_rgba(0,0,0,1)]',
                'overflow-hidden',
                'flex flex-col'
              )}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
            >
              {/* Header */}
              <div className="flex-shrink-0 p-4 md:p-6 border-b-4 border-black bg-gray-50">
                <div className="flex items-start justify-between gap-4">
                  {/* Title and Icon */}
                  <div className="flex items-start gap-4 flex-1 min-w-0">
                    <AssessmentIcon
                      level={assessment.level}
                      size="large"
                      showBackground
                    />
                    <div className="flex-1 min-w-0">
                      <h2
                        id="modal-title"
                        className="text-xl md:text-2xl font-heading font-black text-black mb-1"
                      >
                        {criterion.name}
                      </h2>
                      <div className="flex items-center gap-2 text-sm text-black">
                        <span className="font-bold">Score:</span>
                        <span className="font-black text-black">
                          {displayScore > 4 ? `${displayScore}/100` : `${displayScore}/4`}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Close Button */}
                  <button
                    onClick={onClose}
                    className="flex-shrink-0 p-2 hover:bg-gray-200 rounded-base transition-colors"
                    aria-label="Close modal"
                  >
                    <X className="w-6 h-6 text-black" />
                  </button>
                </div>
              </div>

              {/* Content - Scrollable */}
              <div className="flex-1 overflow-y-auto p-4 md:p-6">
                {/* Criterion Description */}
                {criterion.description && (
                  <div className="mb-6">
                    <h3 className="text-sm font-heading font-black text-black mb-2">
                      Criterion Description
                    </h3>
                    <p className="text-base text-black leading-relaxed">
                      {criterion.description}
                    </p>
                  </div>
                )}

                {/* Summary */}
                <div className="mb-6">
                  <h3 className="text-sm font-heading font-black text-black mb-2">
                    Assessment Summary
                  </h3>
                  <p className="text-base text-black leading-relaxed">
                    {assessment.summary}
                  </p>
                </div>

                {/* Synthesis */}
                <div className="mb-6 p-4 bg-accent-yellow/20 border-3 border-black rounded-base">
                  <h3 className="text-sm font-heading font-black text-black mb-2">
                    Detailed Analysis
                  </h3>
                  <p className="text-base text-black leading-relaxed">
                    {assessment.synthesis}
                  </p>
                </div>

                {/* Evidence Sources */}
                {assessment.evidence.length > 0 && (
                  <div>
                    <h3 className="text-lg font-heading font-black text-black mb-4">
                      Evidence Sources ({assessment.evidence.length})
                    </h3>
                    <div className="space-y-4">
                      {assessment.evidence.map((evidence, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.2, delay: index * 0.05 }}
                          className="bg-white border-3 border-black rounded-base p-4 shadow-[4px_4px_0px_rgba(0,0,0,1)]"
                        >
                          {/* Source Header */}
                          <div className="flex items-start justify-between gap-3 mb-3">
                            <div className="flex-1">
                              <h4 className="text-base font-heading font-black text-black mb-1">
                                {evidence.source}
                              </h4>
                              {evidence.date && (
                                <div className="flex items-center gap-1 text-xs text-black">
                                  <Calendar className="w-3 h-3" />
                                  <span className="font-medium">{evidence.date}</span>
                                </div>
                              )}
                            </div>
                            {evidence.url && (
                              <a
                                href={evidence.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1 px-3 py-1 bg-accent-blue border-2 border-black rounded-base text-sm font-bold hover:bg-accent-blue/80 transition-colors"
                                aria-label={`Open ${evidence.source} in new tab`}
                              >
                                <span className="hidden sm:inline">Visit</span>
                                <ExternalLink className="w-4 h-4" />
                              </a>
                            )}
                          </div>

                          {/* Excerpt */}
                          <div className="mb-3 pl-4 border-l-4 border-black">
                            <p className="text-sm text-black italic">
                              "{evidence.excerpt}"
                            </p>
                          </div>

                          {/* Relevance Score */}
                          <div className="flex items-center gap-3">
                            <span className="text-xs text-black font-bold">
                              Relevance:
                            </span>
                            <div className="flex-1 h-2 bg-gray-200 border-2 border-black rounded-full overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${evidence.relevance * 100}%` }}
                                transition={{ duration: 0.6, delay: 0.2 + index * 0.05 }}
                                className="h-full bg-accent-blue"
                              />
                            </div>
                            <span className="text-xs font-black text-black">
                              {Math.round(evidence.relevance * 100)}%
                            </span>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {/* No Evidence Message */}
                {assessment.evidence.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <p className="text-base">No evidence sources available.</p>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="flex-shrink-0 p-4 md:p-6 border-t-4 border-black bg-gray-50">
                <button
                  onClick={onClose}
                  className="w-full py-3 px-6 bg-black text-white border-2 border-black rounded-base font-bold hover:bg-gray-800 transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};
