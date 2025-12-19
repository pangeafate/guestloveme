/**
 * Card Component - Neobrutalism Design System
 *
 * A flexible card container with thick borders and hard shadows.
 * Provides composition slots for header, body, and footer content.
 *
 * @see DESIGN_GUIDELINES.md - Card Component Pattern
 *
 * Design Specifications:
 * - Border: 2px solid black (4px for emphasis)
 * - Background: White
 * - Shadow: 6px offset hard shadow
 * - Padding: 24px (6 in Tailwind)
 * - Border radius: 6px (rounded-base)
 *
 * @example
 * // Standard card
 * <Card>
 *   <CardHeader>
 *     <CardTitle>Card Title</CardTitle>
 *     <CardDescription>Card description text</CardDescription>
 *   </CardHeader>
 *   <CardContent>
 *     Main content here
 *   </CardContent>
 *   <CardFooter>
 *     <Button>Action</Button>
 *   </CardFooter>
 * </Card>
 *
 * @example
 * // Pillar card with emphasis (heavier border)
 * <Card emphasis className="text-center">
 *   <div className="text-5xl mb-4">🔍</div>
 *   <CardTitle>Visibility</CardTitle>
 *   <CardContent>Description text</CardContent>
 * </Card>
 */

import * as React from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Use heavier 4px border for emphasis (e.g., Three Pillars cards)
   */
  emphasis?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, emphasis = false, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'flex flex-col',
        'p-6',
        'bg-white',
        emphasis ? 'border-4' : 'border-2',
        'border-black',
        'rounded-base', // 6px
        'shadow-[6px_6px_0px_black]', // 6px offset shadow
        'gap-4',
        className
      )}
      {...props}
    />
  )
);
Card.displayName = 'Card';

/**
 * Card Header - Title and description area
 * Use for the top section of a card
 */
export const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('flex flex-col gap-2', className)}
    {...props}
  />
));
CardHeader.displayName = 'CardHeader';

/**
 * Card Title - Main heading in card
 * Uses Space Grotesk font (font-heading)
 */
export const CardTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn('text-xl font-heading font-bold', className)}
    {...props}
  />
));
CardTitle.displayName = 'CardTitle';

/**
 * Card Description - Subheading/supporting text
 * Uses Inter font (font-base)
 */
export const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn('text-sm text-gray-600', className)}
    {...props}
  />
));
CardDescription.displayName = 'CardDescription';

/**
 * Card Content - Main body area
 * No padding (padding is on Card itself)
 */
export const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('flex flex-col gap-4', className)}
    {...props}
  />
));
CardContent.displayName = 'CardContent';

/**
 * Card Footer - Action area at bottom
 * Use for buttons or secondary actions
 */
export const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('flex gap-2', className)}
    {...props}
  />
));
CardFooter.displayName = 'CardFooter';
