/**
 * EvidenceCardGrid Component - SP_003
 *
 * Display 3-5 evidence links supporting the hotel category identification.
 * Each card shows source, excerpt, relevance score, and link to full source.
 *
 * @see 00_IMPLEMENTATION/SPRINTS/SP_003_Category_Discovery_Evidence.md
 * @see DESIGN_GUIDELINES.md - Card Component Pattern
 *
 * Design Specifications:
 * - Grid of evidence cards (3-5 items)
 * - Each card: source icon, excerpt, "View Source" link, relevance badge
 * - Responsive: stack on mobile, 2 cols on tablet+
 * - Neobrutalism styling: 3px border, 4px shadow
 * - Hover effects: slight lift and shadow increase
 *
 * @example
 * <EvidenceCardGrid
 *   evidence={[
 *     {
 *       source: "TripAdvisor",
 *       url: "https://...",
 *       excerpt: "Perfect venue for our conference...",
 *       relevance: 0.95,
 *       date: "2024-11-15"
 *     }
 *   ]}
 * />
 */

import * as React from 'react';
import { ExternalLink, MapPin, Globe, Newspaper } from 'lucide-react';
import { Card } from '@/components/shared/Card';
import { cn } from '@/lib/utils';
import type { Evidence } from '@/types/category.types';

interface EvidenceCardGridProps {
  /**
   * Array of evidence items supporting the categorization
   */
  evidence: Evidence[];
}

/**
 * Get icon for evidence source
 */
const getSourceIcon = (source: string): React.ReactNode => {
  const lowerSource = source.toLowerCase();

  if (lowerSource.includes('tripadvisor') || lowerSource.includes('google') || lowerSource.includes('review')) {
    return <MapPin className="w-5 h-5 text-black" />;
  }

  if (lowerSource.includes('website') || lowerSource.includes('hotel')) {
    return <Globe className="w-5 h-5 text-black" />;
  }

  return <Newspaper className="w-5 h-5 text-black" />;
};

/**
 * Format date to readable string
 */
const formatDate = (dateString?: string): string => {
  if (!dateString) return '';

  const date = new Date(dateString);
  const now = new Date();
  const diffTime = Math.abs(now.getTime() - date.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays < 7) {
    return 'Recent';
  } else if (diffDays < 30) {
    return 'This month';
  } else if (diffDays < 90) {
    return 'Recent';
  }

  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
};

/**
 * Get relevance badge color
 */
const getRelevanceBadgeColor = (relevance: number): string => {
  if (relevance >= 0.9) return 'bg-green-100 text-green-800 border-green-300';
  if (relevance >= 0.8) return 'bg-blue-100 text-blue-800 border-blue-300';
  return 'bg-gray-100 text-gray-800 border-gray-300';
};

/**
 * Individual Evidence Card Component
 */
const EvidenceCard: React.FC<{ evidence: Evidence; index: number }> = ({
  evidence,
  index,
}) => {
  const relevancePercentage = Math.round(evidence.relevance * 100);
  const badgeColor = getRelevanceBadgeColor(evidence.relevance);
  const dateLabel = formatDate(evidence.date);

  return (
    <Card
      className={cn(
        'p-4 transition-all duration-200',
        'hover:-translate-y-1 hover:shadow-[6px_6px_0px_rgba(0,0,0,1)]'
      )}
      data-testid="evidence-card"
    >
      {/* Source Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-accent-yellow border border-black rounded-base">
            {getSourceIcon(evidence.source)}
          </div>
          <span className="font-base font-bold text-base text-black">
            {evidence.source}
          </span>
        </div>

        {dateLabel && (
          <span className="text-xs text-gray-500 font-base">
            {dateLabel}
          </span>
        )}
      </div>

      {/* Excerpt */}
      <blockquote className="text-sm text-gray-600 italic mb-4 leading-relaxed border-l-3 border-gray-300 pl-3">
        "{evidence.excerpt}"
      </blockquote>

      {/* Footer with Link and Relevance */}
      <div className="flex items-center justify-between">
        {/* View Source Link */}
        <a
          href={evidence.url}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            'inline-flex items-center gap-1.5',
            'text-sm font-base font-semibold text-black',
            'hover:text-gray-700 transition-colors',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 rounded-sm'
          )}
          aria-label={`View source on ${evidence.source}`}
        >
          View Source
          <ExternalLink className="w-3.5 h-3.5" />
        </a>

        {/* Relevance Badge */}
        <span
          className={cn(
            'inline-flex items-center gap-1 px-2 py-1',
            'text-xs font-base font-semibold',
            'border rounded-base',
            badgeColor
          )}
          aria-label={`Relevance score: ${relevancePercentage} percent`}
        >
          {relevancePercentage}%
        </span>
      </div>
    </Card>
  );
};

/**
 * Evidence Card Grid Component
 */
export const EvidenceCardGrid: React.FC<EvidenceCardGridProps> = ({
  evidence,
}) => {
  if (!evidence || evidence.length === 0) {
    return null;
  }

  return (
    <div className="w-full">
      {/* Section Header */}
      <h2 className="text-xl md:text-2xl font-heading font-bold mb-6">
        Evidence Supporting This Category
      </h2>

      {/* Evidence Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {evidence.map((item, index) => (
          <EvidenceCard key={index} evidence={item} index={index} />
        ))}
      </div>

      {/* Helper text */}
      <p className="text-sm text-gray-600 mt-4 px-2">
        These sources were analyzed to determine your hotel's online positioning and category.
      </p>
    </div>
  );
};
