/**
 * Criteria Service for SP_004: Criteria Management Flow
 *
 * Provides functions to fetch category-specific criteria for hotel evaluation.
 *
 * Phase 0: Returns mock data from JSON file with simulated 2-second delay
 * Phase 1: Will integrate with n8n webhook for real-time AI generation
 *
 * @see 00_IMPLEMENTATION/SPRINTS/SP_004_Criteria_Management.md
 */

import type { CriteriaResult, Criterion } from '@/types/criteria.types'
import mockData from '@/data/mock/criteriaByCategory.json'

/**
 * Gets criteria for a specific hotel category
 *
 * @param categoryId - The hotel category identifier (e.g., "conference-hotel")
 * @param hotelId - Optional hotel ID for personalized criteria (Phase 1)
 * @returns Promise resolving to CriteriaResult with criteria array and metadata
 *
 * @example
 * ```typescript
 * const result = await getCriteriaForCategory('conference-hotel')
 * if (result.success) {
 *   console.log(`Loaded ${result.criteria.length} criteria`)
 *   console.log(`High priority: ${result.metadata?.importanceDistribution.high}`)
 * }
 * ```
 */
export async function getCriteriaForCategory(
  categoryId: string,
  hotelId?: string
): Promise<CriteriaResult> {
  try {
    // Simulate API delay (2 seconds) to match loading animation
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Find criteria for the requested category
    const categoryData = mockData.categories.find(
      cat => cat.categoryId === categoryId
    )

    // Fall back to default criteria if category not found
    const result = categoryData || mockData.default

    // Calculate metadata
    const metadata = {
      categoryId: result.categoryId,
      categoryName: result.categoryName,
      totalCriteria: result.criteria.length,
      importanceDistribution: calculateImportanceDistribution(result.criteria),
      categoryBreakdown: calculateCategoryBreakdown(result.criteria),
      generatedAt: new Date().toISOString(),
    }

    console.log('✅ Criteria loaded:', {
      categoryId: metadata.categoryId,
      categoryName: metadata.categoryName,
      criteriaCount: metadata.totalCriteria,
      importanceDistribution: metadata.importanceDistribution,
    })

    return {
      success: true,
      criteria: result.criteria,
      metadata,
    }
  } catch (error) {
    console.error('❌ Criteria generation failed:', error)

    return {
      success: false,
      criteria: [],
      error: 'Unable to generate criteria. Please try again.',
    }
  }
}

/**
 * Calculate the distribution of criteria by importance level
 *
 * @param criteria - Array of criteria to analyze
 * @returns Object with counts for high, medium, and low importance
 */
function calculateImportanceDistribution(criteria: Criterion[]): {
  high: number
  medium: number
  low: number
} {
  return {
    high: criteria.filter(c => c.importance === 'high').length,
    medium: criteria.filter(c => c.importance === 'medium').length,
    low: criteria.filter(c => c.importance === 'low').length,
  }
}

/**
 * Calculate how many criteria are in each category group
 *
 * @param criteria - Array of criteria to analyze
 * @returns Record mapping category names to counts
 *
 * @example
 * ```typescript
 * { facilities: 5, services: 3, technology: 4, ... }
 * ```
 */
function calculateCategoryBreakdown(criteria: Criterion[]): Record<string, number> {
  return criteria.reduce((acc, criterion) => {
    acc[criterion.category] = (acc[criterion.category] || 0) + 1
    return acc
  }, {} as Record<string, number>)
}

/**
 * Get criteria by importance level
 * Utility function for filtering criteria
 *
 * @param criteria - Full criteria array
 * @param importance - Importance level to filter by
 * @returns Filtered array of criteria
 */
export function getCriteriaByImportance(
  criteria: Criterion[],
  importance: 'high' | 'medium' | 'low'
): Criterion[] {
  return criteria.filter(c => c.importance === importance)
}

/**
 * Get criteria by category group
 * Utility function for organizing criteria
 *
 * @param criteria - Full criteria array
 * @param category - Category name to filter by
 * @returns Filtered array of criteria
 */
export function getCriteriaByCategory(
  criteria: Criterion[],
  category: string
): Criterion[] {
  return criteria.filter(c => c.category === category)
}

/**
 * Get unique category groups from criteria array
 * Useful for building accordion sections
 *
 * @param criteria - Full criteria array
 * @returns Array of unique category names, sorted by priority
 */
export function getUniqueCategoryGroups(criteria: Criterion[]): string[] {
  const categories = [...new Set(criteria.map(c => c.category))]

  // Sort categories by standard priority order
  const categoryOrder = [
    'facilities',
    'services',
    'technology',
    'location',
    'accommodations',
    'amenities',
  ]

  return categories.sort((a, b) => {
    const indexA = categoryOrder.indexOf(a)
    const indexB = categoryOrder.indexOf(b)

    // If both in order array, sort by that order
    if (indexA !== -1 && indexB !== -1) {
      return indexA - indexB
    }

    // If only one is in order array, prioritize it
    if (indexA !== -1) return -1
    if (indexB !== -1) return 1

    // Otherwise, sort alphabetically
    return a.localeCompare(b)
  })
}

/**
 * Phase 1 Migration Notes:
 *
 * Replace mock data loading with n8n webhook call:
 *
 * ```typescript
 * const response = await fetch(import.meta.env.VITE_N8N_CRITERIA_WEBHOOK, {
 *   method: 'POST',
 *   headers: { 'Content-Type': 'application/json' },
 *   body: JSON.stringify({ categoryId, hotelId })
 * })
 *
 * const data = await response.json()
 * return data
 * ```
 */
