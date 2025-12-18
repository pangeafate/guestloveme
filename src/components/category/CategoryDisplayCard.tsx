/**
 * CategoryDisplayCard Component - SP_003
 *
 * Display identified hotel category with confidence score and description.
 * Shows category name, description, and visual confidence bar with color coding.
 *
 * @see 00_IMPLEMENTATION/SPRINTS/SP_003_Category_Discovery_Evidence.md
 * @see DESIGN_GUIDELINES.md - Card Component Pattern
 *
 * Design Specifications:
 * - Large category name (text-3xl)
 * - Icon based on category type
 * - Description in gray text
 * - Confidence bar with percentage
 *   - Green if confidence > 90%
 *   - Yellow if 75-90%
 *   - Orange if < 75%
 * - Neobrutalism card styling (4px border, 8px shadow)
 *
 * @example
 * <CategoryDisplayCard
 *   category={{
 *     id: "conference-hotel",
 *     name: "Conference Hotel",
 *     description: "Hotels specializing in business events...",
 *     confidence: 0.92
 *   }}
 *   onContinue={() => console.log('Continue clicked')}
 * />
 */

import * as React from 'react';
import { Card } from '@/components/shared/Card';
import { cn } from '@/lib/utils';

interface Category {
  id: string;
  name: string;
  description: string;
  confidence: number; // 0.0 - 1.0
}

interface CategoryDisplayCardProps {
  /**
   * Identified hotel category with confidence score
   */
  category: Category;
  /**
   * Optional callback when user wants to continue
   */
  onContinue?: () => void;
}

/**
 * Get confidence bar color based on confidence score
 */
const getConfidenceColor = (confidence: number): string => {
  if (confidence >= 0.9) return 'bg-green-500';
  if (confidence >= 0.75) return 'bg-yellow-400';
  return 'bg-orange-500';
};

/**
 * Get category icon based on category ID
 * Defaults to hotel emoji if no specific match
 */
const getCategoryIcon = (categoryId: string): string => {
  const iconMap: Record<string, string> = {
    'conference-hotel': '🏨',
    'boutique-hotel': '🏛️',
    'resort-hotel': '🏖️',
    'business-hotel': '💼',
    'budget-hotel': '🏢',
    'luxury-hotel': '✨',
    'airport-hotel': '✈️',
    'casino-hotel': '🎰',
    'spa-hotel': '💆',
    'full-service-hotel': '🏨',
  };

  return iconMap[categoryId] || '🏨';
};

export const CategoryDisplayCard: React.FC<CategoryDisplayCardProps> = ({
  category,
  onContinue,
}) => {
  const confidencePercentage = Math.round(category.confidence * 100);
  const confidenceColor = getConfidenceColor(category.confidence);
  const categoryIcon = getCategoryIcon(category.id);

  return (
    <div className="w-full">
      {/* Section Header */}
      <h2 className="text-xl md:text-2xl font-heading font-bold mb-6">
        Your Hotel Category
      </h2>

      {/* Category Card */}
      <Card emphasis className="p-6 md:p-8">
        {/* Category Name with Icon */}
        <div className="flex items-center gap-3 mb-4">
          <span className="text-4xl" role="img" aria-label="Category icon">
            {categoryIcon}
          </span>
          <h3 className="text-3xl md:text-4xl font-heading font-bold">
            {category.name}
          </h3>
        </div>

        {/* Category Description */}
        <p className="text-lg text-gray-700 mb-6 leading-relaxed">
          {category.description}
        </p>

        {/* Confidence Score */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-base font-base font-semibold text-gray-700">
              Confidence Score
            </span>
            <span className="text-base font-base font-bold text-gray-900">
              {confidencePercentage}%
            </span>
          </div>

          {/* Confidence Bar */}
          <div className="w-full h-3 bg-gray-200 border-2 border-black rounded-base overflow-hidden">
            <div
              className={cn(
                'h-full transition-all duration-700 ease-out',
                confidenceColor
              )}
              style={{ width: `${confidencePercentage}%` }}
            />
          </div>
        </div>
      </Card>

      {/* Disclaimer Text */}
      <p className="text-sm text-gray-600 mt-4 px-2">
        This reflects how your hotel appears online based on reviews, website
        content, and guest feedback.
      </p>
    </div>
  );
};
