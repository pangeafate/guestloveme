/**
 * CriteriaAccordion Component - SP_004
 *
 * Organizes criteria into collapsible sections by category group.
 * Provides smooth expand/collapse animations and keyboard navigation.
 *
 * Features:
 * - Groups criteria by category field (facilities, services, etc.)
 * - Shows count in header (e.g., "Facilities (5)")
 * - First section expanded by default
 * - Smooth height transition animations
 * - Keyboard accessible (Space/Enter to toggle)
 *
 * @see 00_IMPLEMENTATION/SPRINTS/SP_004_Criteria_Management.md
 */

import * as React from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Criterion } from '@/types/criteria.types';
import { CriterionCard } from './CriterionCard';

interface CriteriaAccordionProps {
  /** Array of criteria to display */
  criteria: Criterion[];
  /** Category IDs to expand by default (first category if not specified) */
  defaultExpanded?: string[];
  /** Callback when a criterion is clicked (Phase 1: for editing) */
  onCriterionClick?: (criterion: Criterion) => void;
}

interface CategoryGroup {
  id: string;
  name: string;
  criteria: Criterion[];
  icon: string;
}

// Category display configuration
const CATEGORY_CONFIG: Record<string, { name: string; icon: string; order: number }> = {
  facilities: { name: 'Facilities', icon: '🏢', order: 1 },
  services: { name: 'Services', icon: '🛎️', order: 2 },
  technology: { name: 'Technology', icon: '💻', order: 3 },
  location: { name: 'Location', icon: '📍', order: 4 },
  accommodations: { name: 'Accommodations', icon: '🛏️', order: 5 },
  amenities: { name: 'Amenities', icon: '✨', order: 6 },
};

export const CriteriaAccordion: React.FC<CriteriaAccordionProps> = ({
  criteria,
  defaultExpanded,
  onCriterionClick,
}) => {
  // Group criteria by category
  const categoryGroups = React.useMemo(() => {
    const groups = criteria.reduce<Record<string, Criterion[]>>((acc, criterion) => {
      const category = criterion.category || 'other';
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(criterion);
      return acc;
    }, {});

    // Convert to array and sort by configured order
    return Object.entries(groups)
      .map<CategoryGroup>(([id, criteriaList]) => ({
        id,
        name: CATEGORY_CONFIG[id]?.name || id.charAt(0).toUpperCase() + id.slice(1),
        criteria: criteriaList,
        icon: CATEGORY_CONFIG[id]?.icon || '📋',
      }))
      .sort((a, b) => {
        const orderA = CATEGORY_CONFIG[a.id]?.order || 999;
        const orderB = CATEGORY_CONFIG[b.id]?.order || 999;
        return orderA - orderB;
      });
  }, [criteria]);

  // Initialize expanded state (first category by default)
  const [expandedCategories, setExpandedCategories] = React.useState<Set<string>>(() => {
    if (defaultExpanded) {
      return new Set(defaultExpanded);
    }
    return categoryGroups.length > 0 ? new Set([categoryGroups[0].id]) : new Set();
  });

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories((prev) => {
      const next = new Set(prev);
      if (next.has(categoryId)) {
        next.delete(categoryId);
      } else {
        next.add(categoryId);
      }
      return next;
    });
  };

  const handleKeyDown = (categoryId: string) => (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleCategory(categoryId);
    }
  };

  if (categoryGroups.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        No criteria available
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {categoryGroups.map((group) => {
        const isExpanded = expandedCategories.has(group.id);

        return (
          <div
            key={group.id}
            className="border-3 border-black rounded-base bg-white overflow-hidden"
          >
            {/* Accordion Header */}
            <button
              onClick={() => toggleCategory(group.id)}
              onKeyDown={handleKeyDown(group.id)}
              className={cn(
                'w-full flex items-center justify-between p-4 md:p-5',
                'bg-gray-50 hover:bg-gray-100',
                'transition-colors duration-200',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-inset'
              )}
              aria-expanded={isExpanded}
              aria-controls={`category-${group.id}`}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl" aria-hidden="true">
                  {group.icon}
                </span>
                <h3 className="text-lg md:text-xl font-heading font-bold text-left">
                  {group.name}
                </h3>
                <span className="text-sm md:text-base text-gray-600 font-semibold">
                  ({group.criteria.length})
                </span>
              </div>

              <ChevronDown
                className={cn(
                  'w-6 h-6 transition-transform duration-300',
                  isExpanded && 'rotate-180'
                )}
                aria-hidden="true"
              />
            </button>

            {/* Accordion Content */}
            <div
              id={`category-${group.id}`}
              className={cn(
                'grid transition-all duration-300 ease-in-out',
                isExpanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
              )}
            >
              <div className="overflow-hidden">
                <div className="p-4 md:p-5 space-y-3 bg-white">
                  {group.criteria.map((criterion) => (
                    <CriterionCard
                      key={criterion.id}
                      criterion={criterion}
                      onClick={onCriterionClick ? () => onCriterionClick(criterion) : undefined}
                      showCategory={false}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
