/**
 * CategoryMismatchMessage Component - SP_003
 *
 * Empathetic disclaimer message shown when confidence is low or user might
 * disagree with the identified category. Focuses on opportunity, not criticism.
 *
 * @see 00_IMPLEMENTATION/SPRINTS/SP_003_Category_Discovery_Evidence.md
 * @see DESIGN_GUIDELINES.md - Message Component Pattern
 *
 * Design Specifications:
 * - Light yellow background (bg-yellow-50)
 * - 3px left border in yellow
 * - Lightbulb icon
 * - Empathetic, action-oriented tone
 * - Shows if confidence < 0.9 (or forced via props)
 *
 * Tone Guidelines:
 * - Empathetic, not judgmental
 * - Focus on opportunity, not criticism
 * - Action-oriented language
 * - Reassure that analysis is helpful regardless
 *
 * @example
 * <CategoryMismatchMessage
 *   confidence={0.82}
 *   categoryName="Conference Hotel"
 * />
 */

import * as React from 'react';
import { Lightbulb } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CategoryMismatchMessageProps {
  /**
   * Confidence score from category identification (0.0 - 1.0)
   */
  confidence: number;

  /**
   * Name of the identified category
   */
  categoryName: string;

  /**
   * Force show/hide regardless of confidence score
   * If not provided, shows when confidence < 0.9
   */
  show?: boolean;

  /**
   * Additional CSS classes
   */
  className?: string;
}

export const CategoryMismatchMessage: React.FC<CategoryMismatchMessageProps> = ({
  confidence,
  categoryName,
  show,
  className,
}) => {
  // Determine if message should be displayed
  const shouldShow = show !== undefined ? show : confidence < 0.9;

  if (!shouldShow) {
    return null;
  }

  // Determine emphasis level based on confidence
  const isLowConfidence = confidence < 0.85;

  return (
    <div
      className={cn(
        'w-full rounded-base p-4 md:p-6',
        'bg-yellow-50 border-l-4 border-yellow-400',
        'space-y-3',
        className
      )}
      role="note"
      aria-label="Important information about category identification"
    >
      {/* Header with Icon */}
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 p-2 bg-yellow-100 border-2 border-yellow-400 rounded-base">
          <Lightbulb className="w-5 h-5 text-yellow-700" />
        </div>

        <div className="flex-1 space-y-2">
          <h3 className="text-base md:text-lg font-base font-bold text-gray-900">
            Important Note
          </h3>

          {/* Main Message */}
          <p className="text-sm md:text-base text-gray-700 leading-relaxed">
            This category reflects your <strong>current online presence</strong>,
            not necessarily your intended positioning.
          </p>

          {/* Low Confidence Additional Context */}
          {isLowConfidence && (
            <p className="text-sm md:text-base text-gray-700 leading-relaxed">
              The confidence score is below 85%, which means there may be mixed
              signals in your online presence or limited information available.
            </p>
          )}

          {/* Action-Oriented Guidance */}
          <div className="mt-3 space-y-1.5">
            <p className="text-sm md:text-base text-gray-700 font-semibold">
              If this doesn't match your vision:
            </p>
            <ul className="space-y-1 ml-4">
              <li className="text-sm text-gray-700 flex items-start gap-2">
                <span className="text-yellow-600 mt-0.5">•</span>
                <span>
                  The criteria analysis will help identify gaps between your
                  positioning and online perception
                </span>
              </li>
              <li className="text-sm text-gray-700 flex items-start gap-2">
                <span className="text-yellow-600 mt-0.5">•</span>
                <span>
                  You'll see exactly what to emphasize in your online presence
                </span>
              </li>
              <li className="text-sm text-gray-700 flex items-start gap-2">
                <span className="text-yellow-600 mt-0.5">•</span>
                <span>
                  Quick wins will suggest specific, actionable improvements
                </span>
              </li>
            </ul>
          </div>

          {/* Reassurance */}
          <p className="text-sm text-gray-600 italic mt-3">
            This analysis is designed to help you understand and improve your
            online positioning, regardless of whether it currently matches your
            goals.
          </p>
        </div>
      </div>
    </div>
  );
};
