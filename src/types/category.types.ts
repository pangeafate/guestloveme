/**
 * Category Types for SP_003: Category Discovery & Evidence Flow
 * Defines all category-related interfaces for hotel categorization
 *
 * @see 00_IMPLEMENTATION/SPRINTS/SP_003_Category_Discovery_Evidence.md
 */

/**
 * Represents a hotel category with confidence score
 */
export interface Category {
  /** Unique category identifier (e.g., "conference-hotel", "boutique-hotel") */
  id: string;

  /** Human-readable category name (e.g., "Conference Hotel") */
  name: string;

  /** Brief description explaining what this category represents */
  description: string;

  /** Confidence score from 0.0 to 1.0 indicating certainty of categorization */
  confidence: number;
}

/**
 * Evidence supporting the category identification
 * Each piece of evidence includes source, excerpt, and relevance score
 */
export interface Evidence {
  /** Source name (e.g., "TripAdvisor", "Google Reviews", "Hotel Website") */
  source: string;

  /** URL to the evidence source (clickable link) */
  url: string;

  /** Relevant excerpt from the source (1-2 sentences, ~150 chars max) */
  excerpt: string;

  /** Relevance score from 0.0 to 1.0 indicating how strongly this supports the category */
  relevance: number;

  /** Optional ISO date string when the evidence was published/collected */
  date?: string;
}

/**
 * Alternative category that was considered but not selected
 * Helps explain the categorization decision
 */
export interface AlternativeCategory {
  /** Unique category identifier */
  id: string;

  /** Human-readable category name */
  name: string;

  /** Confidence score for this alternative */
  confidence: number;

  /** Explanation of why this category was considered */
  reason: string;
}

/**
 * Complete result from category identification service
 * Includes primary category, evidence, and metadata
 */
export interface CategoryIdentificationResult {
  /** Whether the identification was successful */
  success: boolean;

  /** The identified primary category */
  category: Category;

  /** Array of evidence supporting the categorization (3-5 items) */
  evidence: Evidence[];

  /** Optional alternative categories that were considered */
  alternativeCategories?: AlternativeCategory[];

  /** Optional metadata about the analysis process */
  metadata?: {
    /** ISO timestamp when analysis was performed */
    analysisDate: string;

    /** Number of sources analyzed to determine category */
    sourcesAnalyzed: number;

    /** Minimum confidence threshold used (typically 0.85) */
    confidenceThreshold: number;

    /** Optional detailed reasoning for the categorization */
    reasoning?: string;
  };

  /** Error message if success is false */
  error?: string;
}

export type CategoryFlowState =
  | 'idle'
  | 'loading'
  | 'category_identified'
  | 'confirmed'
  | 'error';

export interface CategoryIdentificationRequest {
  hotelId: string;
  hotelName: string;
  hotelWebsite?: string;
}
