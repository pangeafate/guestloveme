/**
 * Category Service for SP_003: Category Discovery & Evidence Flow
 * Handles category identification data fetching
 *
 * Phase 0: Returns mock data with simulated delay
 * Phase 1: Will call n8n webhook for real-time analysis
 *
 * @module categoryService
 */

import type {
  CategoryIdentificationResult,
  CategoryIdentificationRequest,
} from '@/types/category.types';
import mockData from '@/data/mock/categoryIdentification.json';

/**
 * Identifies hotel category based on online presence analysis
 *
 * In Phase 0: Returns mock data with 2-3 second delay to simulate AI analysis
 * In Phase 1: Will call n8n webhook to perform real analysis
 *
 * @param hotelId - Unique identifier for the hotel
 * @param hotelName - Name of the hotel for context
 * @param hotelWebsite - Optional website URL for additional analysis
 * @returns Promise resolving to category identification result
 *
 * @example
 * ```typescript
 * const result = await identifyCategory(
 *   'grand-palace-hotel-ny',
 *   'Grand Palace Hotel',
 *   'https://grandpalacehotel.com'
 * );
 *
 * if (result.success) {
 *   console.log(`Category: ${result.category.name}`);
 *   console.log(`Confidence: ${result.category.confidence * 100}%`);
 *   console.log(`Evidence count: ${result.evidence.length}`);
 * }
 * ```
 */
export async function identifyCategory(
  hotelId: string,
  hotelName: string,
  hotelWebsite?: string
): Promise<CategoryIdentificationResult> {
  try {
    // Simulate realistic API delay (2000-3000ms)
    const delay = 2000 + Math.random() * 1000;
    await new Promise((resolve) => setTimeout(resolve, delay));

    // Find matching scenario in mock data or use default
    const scenario = mockData.searches.find(
      (search) => search.hotelId === hotelId
    ) || mockData.default;

    // Return successful result matching the CategoryIdentificationResult interface
    return {
      success: true,
      category: scenario.identifiedCategory,
      evidence: scenario.evidence,
      alternativeCategories: scenario.alternativeCategories,
      metadata: scenario.metadata,
    };
  } catch (error) {
    // Log error for debugging
    console.error('Category identification failed:', error);

    // Return error result with fallback category
    return {
      success: false,
      category: mockData.default.identifiedCategory,
      evidence: [],
      error: error instanceof Error
        ? error.message
        : 'Unable to identify category. Please try again.',
    };
  }
}

/**
 * Validates category identification request parameters
 *
 * @param request - The request parameters to validate
 * @returns True if valid, throws error if invalid
 * @throws Error if required parameters are missing or invalid
 *
 * @internal
 */
export function validateCategoryRequest(
  request: CategoryIdentificationRequest
): boolean {
  if (!request.hotelId || request.hotelId.trim() === '') {
    throw new Error('Hotel ID is required');
  }

  if (!request.hotelName || request.hotelName.trim() === '') {
    throw new Error('Hotel name is required');
  }

  if (request.hotelWebsite && !isValidUrl(request.hotelWebsite)) {
    throw new Error('Invalid hotel website URL');
  }

  return true;
}

/**
 * Validates URL format
 *
 * @param url - URL string to validate
 * @returns True if valid URL format
 *
 * @internal
 */
function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

/**
 * Gets confidence level description based on confidence score
 *
 * @param confidence - Confidence score from 0.0 to 1.0
 * @returns Human-readable confidence level
 *
 * @example
 * ```typescript
 * getConfidenceLevel(0.95); // "Very High"
 * getConfidenceLevel(0.82); // "Medium"
 * getConfidenceLevel(0.65); // "Low"
 * ```
 */
export function getConfidenceLevel(confidence: number): string {
  if (confidence >= 0.9) return 'Very High';
  if (confidence >= 0.8) return 'High';
  if (confidence >= 0.7) return 'Medium';
  if (confidence >= 0.6) return 'Moderate';
  return 'Low';
}

/**
 * Gets confidence color class based on confidence score
 *
 * @param confidence - Confidence score from 0.0 to 1.0
 * @returns Tailwind color class for visualization
 *
 * @example
 * ```typescript
 * getConfidenceColor(0.95); // "bg-green-500"
 * getConfidenceColor(0.82); // "bg-yellow-400"
 * getConfidenceColor(0.65); // "bg-orange-500"
 * ```
 */
export function getConfidenceColor(confidence: number): string {
  if (confidence >= 0.9) return 'bg-green-500';
  if (confidence >= 0.75) return 'bg-yellow-400';
  return 'bg-orange-500';
}

/**
 * Formats confidence score as percentage string
 *
 * @param confidence - Confidence score from 0.0 to 1.0
 * @returns Formatted percentage string (e.g., "92%")
 */
export function formatConfidence(confidence: number): string {
  return `${Math.round(confidence * 100)}%`;
}

// Phase 1 Migration Note:
// To migrate to n8n webhook, replace the identifyCategory function with:
/*
export async function identifyCategory(
  hotelId: string,
  hotelName: string,
  hotelWebsite?: string
): Promise<CategoryIdentificationResult> {
  try {
    const response = await fetch(import.meta.env.VITE_N8N_CATEGORY_WEBHOOK, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ hotelId, hotelName, hotelWebsite }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Category identification failed:', error);
    return {
      success: false,
      category: null,
      evidence: [],
      error: error instanceof Error
        ? error.message
        : 'Unable to identify category. Please try again.',
    };
  }
}
*/
