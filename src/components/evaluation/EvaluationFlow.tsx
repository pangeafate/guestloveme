/**
 * EvaluationFlow Component - SP_006
 *
 * Main orchestrator component managing the evaluation flow.
 * Handles state machine: loading → evaluated → completed
 *
 * Features:
 * - Auto-starts evaluation on mount
 * - Displays loading animation (3 seconds)
 * - Shows evaluation results with all sections
 * - Provides "Start Over" button
 * - Full error handling
 *
 * Layout Sections:
 * 1. Header (hotel + category context)
 * 2. Loading animation OR results display
 * 3. Performance Summary (score cards)
 * 4. Evaluation Grid (assessment cards)
 * 5. Quick Wins Section
 * 6. Long-Term Plan Section
 * 7. "Start Over" button
 *
 * @see 00_IMPLEMENTATION/SPRINTS/SP_006_Evaluation_System.md
 */

import * as React from 'react';
import { AlertCircle, RotateCcw } from 'lucide-react';
import { Hotel } from '@/types/hotel.types';
import { Category } from '@/types/category.types';
import { Criterion } from '@/types/criteria.types';
import { EvaluationResult, Assessment } from '@/types/evaluation.types';
import { EvaluationLoadingAnimation } from './EvaluationLoadingAnimation';
import { EvaluationTable } from './EvaluationTable';
import { QuickWinsSection } from './QuickWinsSection';
import { LongTermPlanSection } from './LongTermPlanSection';
import { AssessmentDetailModal } from './AssessmentDetailModal';
import { Button } from '@/components/shared/Button';

interface EvaluationFlowProps {
  /** Hotel data from SP_002 */
  hotel: Hotel;

  /** Category data from SP_003 */
  category: Category;

  /** Criteria to evaluate against (from SP_004) */
  criteria: Criterion[];

  /** Callback when user wants to start over */
  onComplete: () => void;

  /** Optional initial evaluation result for testing */
  initialEvaluation?: EvaluationResult;
}

type FlowState = 'loading' | 'evaluated' | 'error';

export const EvaluationFlow: React.FC<EvaluationFlowProps> = ({
  hotel,
  category,
  criteria,
  onComplete,
  initialEvaluation,
}) => {
  // State machine
  const [flowState, setFlowState] = React.useState<FlowState>(
    initialEvaluation ? 'evaluated' : 'loading'
  );
  const [evaluation, setEvaluation] = React.useState<EvaluationResult | null>(
    initialEvaluation || null
  );
  const [error, setError] = React.useState<string | null>(null);

  // Modal state for viewing assessment details
  const [selectedAssessment, setSelectedAssessment] = React.useState<Assessment | null>(null);
  const [selectedCriterion, setSelectedCriterion] = React.useState<Criterion | null>(null);

  // Auto-start evaluation on mount
  React.useEffect(() => {
    if (!initialEvaluation && flowState === 'loading') {
      performEvaluation();
    }
  }, []);

  const performEvaluation = async () => {
    try {
      console.log('🔄 Starting evaluation for:', {
        hotelId: hotel.id,
        hotelName: hotel.fullName,
        categoryId: category.id,
        categoryName: category.name,
        criteriaCount: criteria.length,
      });

      // Simulate evaluation delay (3 seconds to match loading animation)
      await new Promise((resolve) => setTimeout(resolve, 3000));

      // TODO: Replace with real evaluation service call
      // const result = await evaluateHotel(hotel.id, category.id, criteria);

      // Mock evaluation result for now
      const mockEvaluation: EvaluationResult = {
        success: true,
        hotelId: hotel.id,
        categoryId: category.id,
        assessments: criteria.map((criterion, index) => ({
          criterionId: criterion.id,
          level: ['great', 'ok', 'needs_improvement', 'no_evidence'][Math.floor(Math.random() * 4)] as any,
          score: Math.floor(Math.random() * 100),
          summary: `Assessment summary for ${criterion.name}`,
          evidence: [
            {
              source: 'TripAdvisor',
              url: 'https://tripadvisor.com',
              excerpt: 'Sample review excerpt...',
              relevance: 0.85,
            },
          ],
          synthesis: `Detailed analysis of ${criterion.name} performance.`,
        })),
        overallScore: Math.floor(Math.random() * 100),
        distribution: {
          great: Math.floor(Math.random() * criteria.length),
          ok: Math.floor(Math.random() * criteria.length),
          needs_improvement: Math.floor(Math.random() * criteria.length),
          no_evidence: Math.floor(Math.random() * criteria.length),
        },
        quickWins: [
          {
            criterionId: criteria[0]?.id || 'mock-1',
            title: 'Add Conference Room Photos',
            action: 'Upload high-quality photos of conference spaces to website',
            impact: 'high',
            effort: 'low',
            timeline: '1-2 days',
            reasoning: 'Visual content significantly improves booking conversions',
          },
          {
            criterionId: criteria[1]?.id || 'mock-2',
            title: 'Update Room Capacity Information',
            action: 'List exact capacity numbers for each meeting room',
            impact: 'high',
            effort: 'low',
            timeline: '1 day',
            reasoning: 'Event planners need precise capacity data',
          },
        ],
        longTermPlan: [
          {
            criterionId: criteria[2]?.id || 'mock-3',
            title: 'Implement Virtual Tour',
            action: 'Create 360-degree virtual tours of conference facilities',
            impact: 'high',
            effort: 'high',
            timeline: '2-3 months',
            reasoning: 'Virtual tours increase booking confidence and reduce site visit needs',
          },
        ],
        metadata: {
          evaluatedAt: new Date().toISOString(),
          totalCriteria: criteria.length,
          evidenceCount: criteria.length * 2,
          averageConfidence: 0.85,
        },
      };

      setEvaluation(mockEvaluation);
      setFlowState('evaluated');
      setError(null);

      console.log('✅ Evaluation complete:', {
        overallScore: mockEvaluation.overallScore,
        assessmentsCount: mockEvaluation.assessments.length,
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to evaluate hotel';
      setError(errorMessage);
      setFlowState('error');
      console.error('❌ Evaluation error:', err);
    }
  };

  const handleRetry = () => {
    setFlowState('loading');
    setError(null);
    performEvaluation();
  };

  const handleStartOver = () => {
    console.log('✅ User requested start over');
    onComplete();
  };

  const handleViewDetails = (assessment: Assessment) => {
    // Find the criterion for this assessment
    const criterion = criteria.find((c) => c.id === assessment.criterionId);
    if (criterion) {
      setSelectedAssessment(assessment);
      setSelectedCriterion(criterion);
    }
  };

  const handleCloseModal = () => {
    setSelectedAssessment(null);
    setSelectedCriterion(null);
  };

  // Render based on state
  switch (flowState) {
    case 'loading':
      return (
        <EvaluationLoadingAnimation
          hotelName={hotel.fullName}
          categoryName={category.name}
        />
      );

    case 'error':
      return (
        <div className="min-h-screen bg-white flex items-center justify-center px-4 py-12">
          <div className="max-w-md w-full text-center">
            <div className="bg-red-50 border-3 border-red-600 rounded-base p-8 shadow-[4px_4px_0px_rgba(220,38,38,1)]">
              <AlertCircle className="w-16 h-16 text-red-600 mx-auto mb-4" />
              <h2 className="text-2xl font-heading font-black text-black mb-3">
                Evaluation Error
              </h2>
              <p className="text-base text-black mb-6">
                {error || 'Unable to complete evaluation. Please try again.'}
              </p>
              <Button variant="primary" size="medium" onClick={handleRetry}>
                Retry Evaluation
              </Button>
            </div>
          </div>
        </div>
      );

    case 'evaluated':
      if (!evaluation) {
        return null;
      }

      return (
        <div className="min-h-screen bg-white px-4 py-12">
          <div className="max-w-7xl mx-auto space-y-12">
            {/* Header Section */}
            <div className="text-center space-y-4">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-black text-black">
                Evaluation Results
              </h1>
              <p className="text-base md:text-lg text-black max-w-3xl mx-auto leading-relaxed">
                We evaluated <strong>{hotel.fullName}</strong> against{' '}
                <strong>{criteria.length} criteria</strong> for the{' '}
                <strong>{category.name}</strong> category.
              </p>
            </div>

            {/* Performance Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
              {/* Overall Score */}
              <div className="text-center p-6 border-4 border-black rounded-sm bg-yellow-400 shadow-[6px_6px_0px_black]">
                <div className="text-4xl font-heading font-black text-black">
                  {evaluation.overallScore}
                </div>
                <div className="text-sm font-base font-bold text-black mt-1">
                  Overall Score
                </div>
              </div>

              {/* Great Count */}
              <div className="text-center p-6 border-4 border-black rounded-sm bg-yellow-400 shadow-[6px_6px_0px_black]">
                <div className="text-4xl font-heading font-black text-yellow-900">
                  {evaluation.distribution.great}
                </div>
                <div className="text-sm font-base font-bold text-black mt-1">
                  Great
                </div>
              </div>

              {/* OK Count */}
              <div className="text-center p-6 border-4 border-black rounded-sm bg-green-400 shadow-[6px_6px_0px_black]">
                <div className="text-4xl font-heading font-black text-green-900">
                  {evaluation.distribution.ok}
                </div>
                <div className="text-sm font-base font-bold text-black mt-1">
                  OK
                </div>
              </div>

              {/* Needs Improvement Count */}
              <div className="text-center p-6 border-4 border-black rounded-sm bg-orange-400 shadow-[6px_6px_0px_black]">
                <div className="text-4xl font-heading font-black text-orange-900">
                  {evaluation.distribution.needs_improvement}
                </div>
                <div className="text-sm font-base font-bold text-black mt-1">
                  Needs Work
                </div>
              </div>
            </div>

            {/* Evaluation Table */}
            <div className="space-y-6">
              <h2 className="text-2xl md:text-3xl font-heading font-black text-black text-center">
                Detailed Assessments
              </h2>
              <EvaluationTable
                hotel={hotel}
                category={category}
                assessments={evaluation.assessments}
                criteria={criteria}
                onViewDetails={handleViewDetails}
              />
            </div>

            {/* Quick Wins Section */}
            {evaluation.quickWins.length > 0 && (
              <QuickWinsSection recommendations={evaluation.quickWins} />
            )}

            {/* Long-Term Plan Section */}
            {evaluation.longTermPlan.length > 0 && (
              <LongTermPlanSection recommendations={evaluation.longTermPlan} />
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-center pt-8">
              <Button
                variant="secondary"
                size="large"
                onClick={handleStartOver}
                className="w-full sm:w-auto"
              >
                <RotateCcw className="w-5 h-5" />
                Start Over
              </Button>
            </div>

            {/* Footer Note */}
            <div className="text-center text-sm text-black pt-4">
              Evaluation completed on {new Date(evaluation.metadata?.evaluatedAt || Date.now()).toLocaleDateString()}
            </div>

            {/* Assessment Detail Modal */}
            <AssessmentDetailModal
              isOpen={!!selectedAssessment}
              onClose={handleCloseModal}
              assessment={selectedAssessment}
              criterion={selectedCriterion}
            />
          </div>
        </div>
      );

    default:
      return null;
  }
};
