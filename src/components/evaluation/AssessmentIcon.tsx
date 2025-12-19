/**
 * AssessmentIcon Component - SP_006
 *
 * Displays assessment level icon with appropriate color coding.
 * Used throughout evaluation UI to indicate criterion performance.
 *
 * @see 00 MIGRATION/GuestLoveMe_VISION.md - Section 6: Criteria Evaluation Matrix
 * @see DESIGN_GUIDELINES.md - Icon Usage
 *
 * Design Specifications:
 * - great: ⭐ Star icon, green color
 * - ok: ✓ CheckCircle icon, yellow color
 * - needs_improvement: ⚠ AlertTriangle icon, orange color
 * - no_evidence: ? HelpCircle icon, gray color
 * - Size variants: small (16px), medium (24px), large (32px)
 *
 * @example
 * <AssessmentIcon level="great" size="medium" />
 * <AssessmentIcon level="needs_improvement" size="small" />
 */

import * as React from 'react';
import { Star, CheckCircle, AlertTriangle, HelpCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { AssessmentLevel } from '@/types/evaluation.types';

interface AssessmentIconProps {
  /**
   * Assessment level determining icon and color
   */
  level: AssessmentLevel;

  /**
   * Icon size variant
   * @default 'medium'
   */
  size?: 'small' | 'medium' | 'large';

  /**
   * Additional CSS classes
   */
  className?: string;

  /**
   * Whether to show background circle
   * @default false
   */
  showBackground?: boolean;
}

/**
 * Get icon component for assessment level
 */
const getIcon = (level: AssessmentLevel) => {
  switch (level) {
    case 'great':
      return Star;
    case 'ok':
      return CheckCircle;
    case 'needs_improvement':
      return AlertTriangle;
    case 'no_evidence':
      return HelpCircle;
  }
};

/**
 * Get color classes for assessment level - Neobrutalism version
 */
const getColorClasses = (level: AssessmentLevel) => {
  switch (level) {
    case 'great':
      return 'text-yellow-900';
    case 'ok':
      return 'text-green-900';
    case 'needs_improvement':
      return 'text-orange-900';
    case 'no_evidence':
      return 'text-gray-700';
  }
};

/**
 * Get background color classes for assessment level - Neobrutalism version
 */
const getBackgroundClasses = (level: AssessmentLevel) => {
  switch (level) {
    case 'great':
      return 'bg-yellow-400';
    case 'ok':
      return 'bg-green-400';
    case 'needs_improvement':
      return 'bg-orange-400';
    case 'no_evidence':
      return 'bg-gray-300';
  }
};

/**
 * Get size in pixels
 */
const getSizeClasses = (size: 'small' | 'medium' | 'large') => {
  switch (size) {
    case 'small':
      return 'w-4 h-4';
    case 'medium':
      return 'w-6 h-6';
    case 'large':
      return 'w-8 h-8';
  }
};

/**
 * Get padding for background circle
 */
const getBackgroundPadding = (size: 'small' | 'medium' | 'large') => {
  switch (size) {
    case 'small':
      return 'p-1';
    case 'medium':
      return 'p-2';
    case 'large':
      return 'p-3';
  }
};

/**
 * Get accessible label for assessment level
 */
const getAriaLabel = (level: AssessmentLevel): string => {
  switch (level) {
    case 'great':
      return 'Great performance';
    case 'ok':
      return 'OK performance';
    case 'needs_improvement':
      return 'Needs improvement';
    case 'no_evidence':
      return 'No evidence found';
  }
};

export const AssessmentIcon: React.FC<AssessmentIconProps> = ({
  level,
  size = 'medium',
  className,
  showBackground = false,
}) => {
  const Icon = getIcon(level);
  const colorClasses = getColorClasses(level);
  const sizeClasses = getSizeClasses(size);

  if (showBackground) {
    const backgroundClasses = getBackgroundClasses(level);
    const paddingClasses = getBackgroundPadding(size);

    return (
      <div
        className={cn(
          'inline-flex items-center justify-center rounded-full border-3 border-black shadow-[2px_2px_0px_black]',
          backgroundClasses,
          paddingClasses,
          className
        )}
        aria-label={getAriaLabel(level)}
        role="img"
      >
        <Icon className={cn(sizeClasses, colorClasses)} />
      </div>
    );
  }

  return (
    <Icon
      className={cn(sizeClasses, colorClasses, className)}
      aria-label={getAriaLabel(level)}
      role="img"
    />
  );
};
