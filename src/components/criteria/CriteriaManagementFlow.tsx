/**
 * CriteriaManagementFlow Component - SP_004
 *
 * Main orchestrator component managing the criteria display flow.
 * Handles state machine: idle → loading → criteria_displayed
 *
 * Features:
 * - Auto-starts criteria loading on mount
 * - Displays loading animation (2 seconds)
 * - Shows criteria in accordion with summary cards
 * - Provides PDF export and proceed buttons
 * - Full error handling
 *
 * @see 00_IMPLEMENTATION/SPRINTS/SP_004_Criteria_Management.md
 */

import * as React from 'react';
import { AlertCircle } from 'lucide-react';
import { Hotel } from '@/types/hotel.types';
import { Category } from '@/types/category.types';
import { Criterion, CriteriaFlowState } from '@/types/criteria.types';
import { getCriteriaForCategory } from '@/services/criteriaService';
import { CriteriaLoadingAnimation } from './CriteriaLoadingAnimation';
import { CriteriaAccordion } from './CriteriaAccordion';
import { PDFExportButton } from './PDFExportButton';
import { Button } from '@/components/shared/Button';

interface CriteriaManagementFlowProps {
  /** Hotel data from SP_002 */
  hotel: Hotel;
  /** Category data from SP_003 */
  category: Category;
  /** Callback when user proceeds to evaluation */
  onProceedToEvaluation: (criteria: Criterion[]) => void;
  /** Optional initial criteria for testing */
  initialCriteria?: Criterion[];
}

export const CriteriaManagementFlow: React.FC<CriteriaManagementFlowProps> = ({
  hotel,
  category,
  onProceedToEvaluation,
  initialCriteria,
}) => {
  // State machine
  const [flowState, setFlowState] = React.useState<CriteriaFlowState>(
    initialCriteria ? 'criteria_displayed' : 'loading'
  );
  const [criteria, setCriteria] = React.useState<Criterion[]>(initialCriteria || []);
  const [error, setError] = React.useState<string | null>(null);

  // Auto-start criteria generation on mount
  React.useEffect(() => {
    if (!initialCriteria && flowState === 'loading') {
      generateCriteria();
    }
  }, []);

  const generateCriteria = async () => {
    try {
      console.log('🔄 Generating criteria for:', {
        categoryId: category.id,
        categoryName: category.name,
        hotelId: hotel.id,
      });

      const result = await getCriteriaForCategory(category.id, hotel.id);

      if (result.success && result.criteria.length > 0) {
        setCriteria(result.criteria);
        setFlowState('criteria_displayed');
        setError(null);

        console.log('✅ Criteria loaded:', {
          count: result.criteria.length,
          distribution: result.metadata?.importanceDistribution,
        });
      } else {
        setError(result.error || 'No criteria generated');
        setFlowState('error');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to generate criteria';
      setError(errorMessage);
      setFlowState('error');
      console.error('❌ Criteria generation error:', err);
    }
  };

  const handleProceedToEvaluation = () => {
    console.log('✅ Proceeding to evaluation with', criteria.length, 'criteria');
    onProceedToEvaluation(criteria);
  };

  const handleRetry = () => {
    setFlowState('loading');
    setError(null);
    generateCriteria();
  };

  // Render based on state
  switch (flowState) {
    case 'loading':
      return (
        <CriteriaLoadingAnimation
          categoryName={category.name}
          categoryId={category.id}
        />
      );

    case 'error':
      return (
        <div className="min-h-screen bg-white flex items-center justify-center px-4 py-12">
          <div className="max-w-md w-full text-center">
            <div className="bg-red-50 border-3 border-red-600 rounded-base p-8 shadow-[4px_4px_0px_rgba(220,38,38,1)]">
              <AlertCircle className="w-16 h-16 text-red-600 mx-auto mb-4" />
              <h2 className="text-2xl font-heading font-bold text-black mb-3">
                Error Loading Criteria
              </h2>
              <p className="text-base text-gray-700 mb-6">
                {error || 'Unable to generate criteria. Please try again.'}
              </p>
              <Button variant="primary" size="medium" onClick={handleRetry}>
                Retry
              </Button>
            </div>
          </div>
        </div>
      );

    case 'criteria_displayed':
      // Calculate importance distribution
      const highCount = criteria.filter((c) => c.importance === 'high').length;
      const mediumCount = criteria.filter((c) => c.importance === 'medium').length;
      const lowCount = criteria.filter((c) => c.importance === 'low').length;

      return (
        <div className="min-h-screen bg-white px-4 py-12">
          <div className="max-w-5xl mx-auto space-y-8">
            {/* Header */}
            <div className="text-center space-y-4">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-black">
                Evaluation Criteria
              </h1>
              <p className="text-base md:text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
                Here are the <strong>{criteria.length} criteria</strong> we'll use to evaluate how{' '}
                <strong>{hotel.fullName}</strong> appears online in the{' '}
                <strong>{category.name}</strong> category.
              </p>
            </div>

            {/* Criteria Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
              {/* High Priority */}
              <div className="text-center p-4 md:p-6 border-3 border-black rounded-base bg-red-50 shadow-[4px_4px_0px_rgba(0,0,0,1)]">
                <div className="text-3xl md:text-4xl font-heading font-bold text-red-600">
                  {highCount}
                </div>
                <div className="text-sm md:text-base font-base font-semibold text-gray-700 mt-1">
                  High Priority
                </div>
              </div>

              {/* Medium Priority */}
              <div className="text-center p-4 md:p-6 border-3 border-black rounded-base bg-yellow-50 shadow-[4px_4px_0px_rgba(0,0,0,1)]">
                <div className="text-3xl md:text-4xl font-heading font-bold text-yellow-600">
                  {mediumCount}
                </div>
                <div className="text-sm md:text-base font-base font-semibold text-gray-700 mt-1">
                  Medium Priority
                </div>
              </div>

              {/* Low Priority */}
              <div className="text-center p-4 md:p-6 border-3 border-black rounded-base bg-green-50 shadow-[4px_4px_0px_rgba(0,0,0,1)]">
                <div className="text-3xl md:text-4xl font-heading font-bold text-green-600">
                  {lowCount}
                </div>
                <div className="text-sm md:text-base font-base font-semibold text-gray-700 mt-1">
                  Low Priority
                </div>
              </div>
            </div>

            {/* Criteria Accordion */}
            <div className="py-4">
              <CriteriaAccordion criteria={criteria} />
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between max-w-3xl mx-auto pt-4">
              <PDFExportButton
                criteria={criteria}
                hotel={hotel}
                category={category}
              />

              <Button
                variant="primary"
                size="large"
                onClick={handleProceedToEvaluation}
                className="w-full sm:w-auto"
              >
                Proceed to Criteria Evaluation
              </Button>
            </div>

            {/* Optional: Criteria Count Footer */}
            <div className="text-center text-sm text-gray-600 pt-4">
              Displaying all {criteria.length} criteria for {category.name}
            </div>
          </div>
        </div>
      );

    default:
      return null;
  }
};
