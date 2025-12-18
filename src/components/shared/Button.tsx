/**
 * Button Component - Neobrutalism Design System
 *
 * A bold, impactful button component following the neobrutalism design language.
 * Features hard shadows, thick borders, and the signature hover effect where
 * the button "presses into" the surface.
 *
 * @see DESIGN_GUIDELINES.md - Button Component Pattern
 *
 * Design Specifications:
 * - Border: 2px solid black
 * - Shadow: 8px offset hard shadow (no blur)
 * - Hover: Element translates 8px right/down, shadow disappears
 * - Transitions: All properties with 200ms duration
 * - Accessibility: Focus rings, keyboard navigation
 *
 * @example
 * // Primary CTA button
 * <Button variant="primary" size="lg">
 *   Start Analysis
 * </Button>
 *
 * @example
 * // Secondary button
 * <Button variant="secondary">
 *   Learn More
 * </Button>
 */

import * as React from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * Visual style variant
   * - primary: Yellow background (accent-yellow) - Use for main CTAs
   * - secondary: White background - Use for secondary actions
   */
  variant?: 'primary' | 'secondary';

  /**
   * Size variant
   * - small: px-4 py-2 text-sm
   * - medium: px-6 py-3 text-base (default)
   * - large: px-8 py-4 text-lg
   */
  size?: 'small' | 'medium' | 'large';

  /**
   * Full width button (stretches to container width)
   */
  fullWidth?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'medium',
      fullWidth = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    // Base classes (always applied)
    const baseClasses = [
      'inline-flex items-center justify-center',
      'border-2 border-black',
      'rounded-base', // 6px border radius
      'font-base font-semibold',
      'transition-all duration-200',
      // Neobrutalism hover effect (translate + remove shadow)
      'hover:translate-x-[8px] hover:translate-y-[8px] hover:shadow-none',
      // Focus state (accessibility)
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2',
      // Disabled state
      'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:shadow-shadow',
    ];

    // Variant-specific classes
    const variantClasses = {
      primary: [
        'bg-accent-yellow',
        'text-black',
        'shadow-shadow', // 8px offset shadow
      ],
      secondary: [
        'bg-white',
        'text-black',
        'shadow-shadow',
      ],
    };

    // Size-specific classes
    const sizeClasses = {
      small: 'px-4 py-2 text-sm gap-1.5',
      medium: 'px-6 py-3 text-base gap-2',
      large: 'px-8 py-4 text-lg gap-2.5',
    };

    // Width class
    const widthClass = fullWidth ? 'w-full' : '';

    return (
      <button
        ref={ref}
        className={cn(
          baseClasses,
          variantClasses[variant],
          sizeClasses[size],
          widthClass,
          className
        )}
        disabled={disabled}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
