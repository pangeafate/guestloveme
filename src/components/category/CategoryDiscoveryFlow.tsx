/**
 * CategoryDiscoveryFlow Component - SP_003 (ORCHESTRATOR)
 *
 * Main orchestrator component managing the category discovery flow.
 * Handles state machine transitions through the identification process.
 *
 * @see 00_IMPLEMENTATION/SPRINTS/SP_003_Category_Discovery_Evidence.md
 * @see DESIGN_GUIDELINES.md - Flow Component Pattern
 *
 * State Machine:
 * idle → loading → category_identified → confirmed
 *
 * States:
 * - idle: Initial state (shouldn't be visible in production flow)
 * - loading: CategoryLoadingAnimation (2-3 seconds)
 * - category_identified: Shows category, evidence, and disclaimer
 * - confirmed: User clicked "Continue to Criteria" (fires callback)
 * - error: Error state with retry option
 *
 * @example
 * <CategoryDiscoveryFlow
 *   hotel={confirmedHotel}
 *   onCategoryConfirmed={(category) => {
 *     console.log('Category confirmed:', category);
 *     // Navigate to next step
 *   }}
 * />
 */

import * as React from 'react';
import { AlertCircle, CheckCircle } from 'lucide-react';
import type { Hotel } from '@/types/hotel.types';
import type {
  Category,
  Evidence,
  CategoryFlowState,
} from '@/types/category.types';
import { identifyCategory } from '@/services/categoryService';
import { CategoryLoadingAnimation } from './CategoryLoadingAnimation';
import { CategoryDisplayCard } from './CategoryDisplayCard';
import { EvidenceCardGrid } from './EvidenceCardGrid';
import { CategoryMismatchMessage } from './CategoryMismatchMessage';
import { Button } from '@/components/shared/Button';

interface CategoryDiscoveryFlowProps {
  /**
   * Confirmed hotel from previous flow (SP_002)
   */
  hotel: Hotel;

  /**
   * Callback fired when user confirms category and wants to continue
   */
  onCategoryConfirmed: (category: Category) => void;

  /**
   * Optional pre-loaded category (for testing or skip-ahead scenarios)
   */
  initialCategory?: Category;

  /**
   * Optional pre-loaded evidence (for testing)
   */
  initialEvidence?: Evidence[];
}

export const CategoryDiscoveryFlow: React.FC<CategoryDiscoveryFlowProps> = ({
  hotel,
  onCategoryConfirmed,
  initialCategory,
  initialEvidence,
}) => {
  // State management
  const [flowState, setFlowState] = React.useState<CategoryFlowState>(
    initialCategory ? 'category_identified' : 'loading'
  );
  const [category, setCategory] = React.useState<Category | null>(
    initialCategory || null
  );
  const [evidence, setEvidence] = React.useState<Evidence[]>(
    initialEvidence || []
  );
  const [error, setError] = React.useState<string | null>(null);

  /**
   * Auto-start category analysis on mount
   */
  React.useEffect(() => {
    if (!initialCategory && flowState === 'loading') {
      analyzeCategory();
    }
  }, []); // Only run once on mount

  /**
   * Perform category analysis using the service
   */
  const analyzeCategory = async () => {
    try {
      setFlowState('loading');
      setError(null);

      // Call category service (returns mock data in Phase 0)
      const result = await identifyCategory(
        hotel.id,
        hotel.name,
        hotel.website
      );

      if (result.success && result.category) {
        setCategory(result.category);
        setEvidence(result.evidence || []);
        setFlowState('category_identified');

        // Log for debugging
        console.log('✅ Category Identified:', {
          category: result.category.name,
          confidence: result.category.confidence,
          evidenceCount: result.evidence?.length || 0,
        });
      } else {
        throw new Error(result.error || 'Failed to identify category');
      }
    } catch (err) {
      console.error('Category analysis error:', err);
      setError(
        err instanceof Error ? err.message : 'Failed to identify category'
      );
      setFlowState('error');
    }
  };

  /**
   * Handle user clicking "Continue to Criteria"
   */
  const handleContinue = () => {
    if (category) {
      setFlowState('confirmed');
      onCategoryConfirmed(category);
    }
  };

  /**
   * Handle retry after error
   */
  const handleRetry = () => {
    analyzeCategory();
  };

  // Render based on current flow state
  switch (flowState) {
    case 'loading':
      return (
        <CategoryLoadingAnimation
          hotelName={hotel.name}
          hotelWebsite={hotel.website}
        />
      );

    case 'category_identified':
      if (!category) {
        return null; // Should never happen, but TypeScript safety
      }

      return (
        <div className="min-h-screen bg-white px-4 py-8 md:py-12">
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Category Display */}
            <CategoryDisplayCard category={category} />

            {/* Disclaimer Message (if confidence < 0.9) */}
            {category.confidence < 0.9 && (
              <CategoryMismatchMessage
                confidence={category.confidence}
                categoryName={category.name}
              />
            )}

            {/* Evidence Grid */}
            {evidence.length > 0 && <EvidenceCardGrid evidence={evidence} />}

            {/* Continue Button */}
            <div className="pt-4">
              <Button
                variant="primary"
                size="large"
                fullWidth
                onClick={handleContinue}
                aria-label="Continue to criteria analysis"
              >
                Continue to Criteria Analysis
              </Button>
            </div>
          </div>
        </div>
      );

    case 'confirmed':
      return (
        <div className="min-h-screen flex items-center justify-center bg-white px-4">
          <div className="text-center max-w-md">
            <div className="inline-flex items-center justify-center w-20 h-20 mb-4 bg-green-100 border-3 border-green-500 rounded-full">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h2 className="text-2xl md:text-3xl font-heading font-bold mb-2">
              Category Confirmed
            </h2>
            <p className="text-lg text-gray-600">
              Preparing criteria analysis...
            </p>
          </div>
        </div>
      );

    case 'error':
      return (
        <div className="min-h-screen flex items-center justify-center bg-white px-4">
          <div className="max-w-md w-full">
            <div className="bg-red-50 border-3 border-red-500 rounded-base p-6 md:p-8 shadow-[8px_8px_0px_rgba(0,0,0,1)]">
              {/* Error Icon */}
              <div className="flex items-center justify-center mb-4">
                <div className="p-3 bg-red-100 border-2 border-red-500 rounded-full">
                  <AlertCircle className="w-8 h-8 text-red-600" />
                </div>
              </div>

              {/* Error Message */}
              <h2 className="text-xl md:text-2xl font-heading font-bold text-center mb-3">
                Analysis Failed
              </h2>
              <p className="text-base text-gray-700 text-center mb-6">
                {error ||
                  'We encountered an issue identifying your hotel category. Please try again.'}
              </p>

              {/* Retry Button */}
              <Button
                variant="primary"
                size="large"
                fullWidth
                onClick={handleRetry}
              >
                Try Again
              </Button>
            </div>
          </div>
        </div>
      );

    case 'idle':
    default:
      // Should not be visible in production flow
      return null;
  }
};
