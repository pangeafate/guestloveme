/**
 * ImportanceLevelBadge Component - SP_004
 *
 * Visual indicator showing criterion importance (High/Medium/Low).
 * Uses color coding and neobrutalism styling for quick visual scanning.
 *
 * @see 00_IMPLEMENTATION/SPRINTS/SP_004_Criteria_Management.md
 * @see DESIGN_GUIDELINES.md - Badge Component Pattern
 *
 * Design Specifications:
 * - High: Red badge (bg-red-500, border-red-700)
 * - Medium: Yellow badge (bg-yellow-400, border-yellow-600)
 * - Low: Green badge (bg-green-500, border-green-700)
 * - Border: 2px solid
 * - Size variants: small, medium, large
 * - Accessible: Color + text (not color alone)
 *
 * @example
 * <ImportanceLevelBadge importance="high" />
 * <ImportanceLevelBadge importance="medium" size="small" />
 * <ImportanceLevelBadge importance="low" showLabel={false} />
 */

import * as React from 'react';
import { cn } from '@/lib/utils';

interface ImportanceLevelBadgeProps {
  /**
   * Importance level to display
   */
  importance: 'high' | 'medium' | 'low';

  /**
   * Optional numeric score (1-10) for Phase 1 tooltip
   */
  importanceScore?: number;

  /**
   * Badge size variant
   * @default 'medium'
   */
  size?: 'small' | 'medium' | 'large';

  /**
   * Whether to show the importance text label
   * @default true
   */
  showLabel?: boolean;

  /**
   * Additional CSS classes
   */
  className?: string;
}

/**
 * Get style classes based on importance level
 */
const getImportanceStyles = (importance: 'high' | 'medium' | 'low') => {
  switch (importance) {
    case 'high':
      return {
        bg: 'bg-red-500',
        border: 'border-red-700',
        text: 'text-white',
        label: 'HIGH',
      };
    case 'medium':
      return {
        bg: 'bg-yellow-400',
        border: 'border-yellow-600',
        text: 'text-black',
        label: 'MEDIUM',
      };
    case 'low':
      return {
        bg: 'bg-green-500',
        border: 'border-green-700',
        text: 'text-white',
        label: 'LOW',
      };
  }
};

/**
 * Get size classes based on size variant
 */
const getSizeStyles = (size: 'small' | 'medium' | 'large') => {
  switch (size) {
    case 'small':
      return 'px-2 py-0.5 text-xs';
    case 'medium':
      return 'px-3 py-1 text-sm';
    case 'large':
      return 'px-4 py-1.5 text-base';
  }
};

export const ImportanceLevelBadge: React.FC<ImportanceLevelBadgeProps> = ({
  importance,
  importanceScore,
  size = 'medium',
  showLabel = true,
  className,
}) => {
  const styles = getImportanceStyles(importance);
  const sizeStyles = getSizeStyles(size);

  const capitalizedImportance = importance.charAt(0).toUpperCase() + importance.slice(1);

  return (
    <div
      className={cn(
        'inline-flex items-center justify-center',
        'rounded-base',
        'border-2',
        'font-base font-bold uppercase',
        styles.bg,
        styles.border,
        styles.text,
        sizeStyles,
        importance === 'high' && 'font-extrabold',
        className
      )}
      role="status"
      aria-label={`${capitalizedImportance} importance${
        importanceScore ? ` (score: ${importanceScore}/10)` : ''
      }`}
      title={
        importanceScore
          ? `Importance: ${styles.label} (${importanceScore}/10)`
          : `Importance: ${styles.label}`
      }
    >
      {showLabel ? styles.label : ''}
    </div>
  );
};
