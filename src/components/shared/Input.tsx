/**
 * Input Component - Neobrutalism Design System
 *
 * A text input field with bold borders and focus states.
 * Supports icons, labels, and error states.
 *
 * @see DESIGN_GUIDELINES.md - Input Component Pattern
 *
 * Design Specifications:
 * - Border: 2px solid black
 * - Background: Light gray (#f5f5f5) for secondary-background
 * - Focus: 2px black ring with 2px offset
 * - Font size: 16px minimum (prevents iOS zoom on focus)
 * - Height: Comfortable touch target (min 44px)
 *
 * @example
 * // Basic input
 * <Input
 *   type="text"
 *   placeholder="Enter hotel name..."
 *   value={value}
 *   onChange={(e) => setValue(e.target.value)}
 * />
 *
 * @example
 * // Input with label
 * <div className="flex flex-col gap-2">
 *   <label htmlFor="hotel" className="text-sm font-base font-semibold">
 *     Hotel Name
 *   </label>
 *   <Input
 *     id="hotel"
 *     type="text"
 *     placeholder="e.g., Grand Palace Hotel"
 *   />
 * </div>
 *
 * @example
 * // Input with icon
 * <div className="relative">
 *   <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xl">
 *     🏨
 *   </span>
 *   <Input className="pl-12" placeholder="Hotel name..." />
 * </div>
 */

import * as React from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /**
   * Show error state styling (red border)
   */
  error?: boolean;

  /**
   * Error message to display below input
   */
  errorMessage?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = 'text', error, errorMessage, ...props }, ref) => {
    return (
      <div className="w-full">
        <input
          type={type}
          className={cn(
            // Base styles
            'w-full',
            'px-3 py-2',
            'bg-secondary-background', // Light gray #f5f5f5
            'text-black',
            'border-2',
            error ? 'border-accent-pink' : 'border-black',
            'rounded-base', // 6px
            'font-base',
            'text-base', // 16px minimum for iOS
            // Placeholder
            'placeholder:text-gray-500',
            // Focus state
            'focus-visible:ring-2',
            error ? 'focus-visible:ring-accent-pink' : 'focus-visible:ring-black',
            'focus-visible:ring-offset-2',
            'focus-visible:outline-none',
            // Transitions
            'transition-all duration-200',
            // Disabled state
            'disabled:opacity-50 disabled:cursor-not-allowed',
            className
          )}
          ref={ref}
          aria-invalid={error}
          aria-describedby={errorMessage ? 'input-error' : undefined}
          {...props}
        />
        {error && errorMessage && (
          <p
            id="input-error"
            className="mt-1 text-sm text-accent-pink font-base"
            role="alert"
          >
            {errorMessage}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

/**
 * Label Component - Accessible form label
 *
 * Always associate labels with inputs using htmlFor/id
 *
 * @example
 * <Label htmlFor="hotel-input">Hotel Name</Label>
 * <Input id="hotel-input" />
 */
export const Label = React.forwardRef<
  HTMLLabelElement,
  React.LabelHTMLAttributes<HTMLLabelElement>
>(({ className, ...props }, ref) => (
  <label
    ref={ref}
    className={cn(
      'text-sm font-base font-semibold text-black',
      'cursor-pointer', // Clicking label focuses input
      className
    )}
    {...props}
  />
));

Label.displayName = 'Label';
