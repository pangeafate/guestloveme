/**
 * PerformanceSummaryCard Component - SP_006
 *
 * Displays overall evaluation performance summary with score distribution.
 * Shows overall score, counts, percentages, and visual bars.
 *
 * @see 00 MIGRATION/GuestLoveMe_VISION.md - Section 6: Criteria Evaluation Matrix
 * @see DESIGN_GUIDELINES.md - Card Component Pattern
 *
 * Design Specifications:
 * - Overall score display (1-4 scale or 0-100)
 * - Distribution counts: X Great, Y OK, Z Needs Improvement, W No Evidence
 * - Percentage breakdown with color-coded visual bars
 * - Neobrutalism card styling: 4px border, 8px shadow (emphasis variant)
 * - Color-coded sections matching AssessmentIcon colors
 * - Responsive layout: stacked on mobile, side-by-side on desktop
 *
 * @example
 * <PerformanceSummaryCard
 *   evaluationResult={{
 *     overallScore: 72,
 *     distribution: { great: 5, ok: 8, needs_improvement: 3, no_evidence: 2 },
 *     metadata: { totalCriteria: 18 }
 *   }}
 * />
 */

import * as React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/shared/Card';
import { AssessmentIcon } from './AssessmentIcon';
import { cn } from '@/lib/utils';
import type { EvaluationResult } from '@/types/evaluation.types';

interface PerformanceSummaryCardProps {
  /**
   * Evaluation result data
   */
  evaluationResult: EvaluationResult;

  /**
   * Additional CSS classes
   */
  className?: string;
}

/**
 * Calculate percentage for a count
 */
const calculatePercentage = (count: number, total: number): number => {
  if (total === 0) return 0;
  return Math.round((count / total) * 100);
};

/**
 * Get performance trend icon based on overall score
 */
const getPerformanceTrend = (score: number) => {
  if (score >= 75) return { icon: TrendingUp, label: 'Excellent', color: 'text-green-600' };
  if (score >= 50) return { icon: Minus, label: 'Good', color: 'text-yellow-600' };
  return { icon: TrendingDown, label: 'Needs Work', color: 'text-orange-600' };
};

/**
 * Distribution bar component
 */
interface DistributionBarProps {
  label: string;
  count: number;
  percentage: number;
  color: string;
  icon: React.ReactNode;
}

const DistributionBar: React.FC<DistributionBarProps> = ({
  label,
  count,
  percentage,
  color,
  icon,
}) => (
  <div className="space-y-2">
    {/* Label and count */}
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        {icon}
        <span className="text-sm font-base font-semibold text-black">{label}</span>
      </div>
      <span className="text-sm font-base font-bold text-black">
        {count} ({percentage}%)
      </span>
    </div>

    {/* Progress bar */}
    <div className="w-full h-3 bg-gray-200 border-2 border-black rounded-base overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${percentage}%` }}
        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
        className={cn('h-full', color)}
      />
    </div>
  </div>
);

export const PerformanceSummaryCard: React.FC<PerformanceSummaryCardProps> = ({
  evaluationResult,
  className,
}) => {
  const { overallScore, distribution, metadata } = evaluationResult;
  const totalCriteria = metadata?.totalCriteria || 0;

  // Calculate percentages
  const percentages = {
    great: calculatePercentage(distribution.great, totalCriteria),
    ok: calculatePercentage(distribution.ok, totalCriteria),
    needs_improvement: calculatePercentage(distribution.needs_improvement, totalCriteria),
    no_evidence: calculatePercentage(distribution.no_evidence, totalCriteria),
  };

  // Get performance trend
  const trend = getPerformanceTrend(overallScore);
  const TrendIcon = trend.icon;

  return (
    <Card emphasis className={cn('', className)}>
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <CardTitle className="text-2xl md:text-3xl">Performance Summary</CardTitle>
          <div className={cn('flex items-center gap-2', trend.color)}>
            <TrendIcon className="w-6 h-6" />
            <span className="text-sm font-semibold">{trend.label}</span>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        {/* Overall Score */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="mb-6 p-6 bg-accent-yellow border-3 border-black rounded-base text-center"
        >
          <p className="text-sm font-base font-semibold text-gray-700 mb-2">
            Overall Score
          </p>
          <p className="text-5xl md:text-6xl font-heading font-bold text-black">
            {overallScore}
            <span className="text-2xl md:text-3xl text-gray-600">/100</span>
          </p>
          <p className="text-sm text-gray-600 mt-2">
            Based on {totalCriteria} criteria
          </p>
        </motion.div>

        {/* Distribution Breakdown */}
        <div className="space-y-4">
          <h3 className="text-lg font-heading font-bold text-black mb-4">
            Distribution Breakdown
          </h3>

          {/* Great */}
          <DistributionBar
            label="Great"
            count={distribution.great}
            percentage={percentages.great}
            color="bg-green-600"
            icon={<AssessmentIcon level="great" size="small" />}
          />

          {/* OK */}
          <DistributionBar
            label="OK"
            count={distribution.ok}
            percentage={percentages.ok}
            color="bg-yellow-600"
            icon={<AssessmentIcon level="ok" size="small" />}
          />

          {/* Needs Improvement */}
          <DistributionBar
            label="Needs Improvement"
            count={distribution.needs_improvement}
            percentage={percentages.needs_improvement}
            color="bg-orange-600"
            icon={<AssessmentIcon level="needs_improvement" size="small" />}
          />

          {/* No Evidence */}
          <DistributionBar
            label="No Evidence"
            count={distribution.no_evidence}
            percentage={percentages.no_evidence}
            color="bg-gray-500"
            icon={<AssessmentIcon level="no_evidence" size="small" />}
          />
        </div>

        {/* Additional Stats (if available) */}
        {metadata?.averageConfidence && (
          <div className="mt-6 pt-6 border-t-2 border-black">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-700">Average Confidence</span>
              <span className="font-bold text-black">
                {Math.round(metadata.averageConfidence * 100)}%
              </span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
