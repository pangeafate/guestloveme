/**
 * Criteria Types for SP_004: Criteria Management Flow
 * Defines all criteria-related interfaces for hotel evaluation
 *
 * @see 00_IMPLEMENTATION/SPRINTS/SP_004_Criteria_Management.md
 */

/**
 * Represents a single evaluation criterion
 */
export interface Criterion {
  /** Unique criterion identifier (e.g., "conf-001") */
  id: string;

  /** Criterion name (e.g., "Large Conference Rooms") */
  name: string;

  /** Detailed explanation of the criterion */
  description: string;

  /** Importance level: high, medium, or low */
  importance: 'high' | 'medium' | 'low';

  /** Numeric importance score from 1-10 */
  importanceScore: number;

  /** Category grouping: facilities, services, technology, etc. */
  category: string;

  /** Optional emoji icon for visual identification */
  icon?: string;

  /** Optional reasoning for why this criterion matters (for Phase 1 tooltips) */
  reasoning?: string;
}

/**
 * Complete result from criteria generation service
 * Includes criteria array and analysis metadata
 */
export interface CriteriaResult {
  /** Whether the criteria generation was successful */
  success: boolean;

  /** Array of generated criteria (15-20 items) */
  criteria: Criterion[];

  /** Optional metadata about the generated criteria */
  metadata?: {
    /** Category ID that was analyzed */
    categoryId: string;

    /** Category name for context */
    categoryName: string;

    /** Total number of criteria generated */
    totalCriteria: number;

    /** Breakdown by importance level */
    importanceDistribution: {
      high: number;
      medium: number;
      low: number;
    };

    /** Number of criteria per category group */
    categoryBreakdown: Record<string, number>;

    /** ISO timestamp when criteria were generated */
    generatedAt: string;
  };

  /** Error message if success is false */
  error?: string;
}

/**
 * State machine for criteria management flow
 */
export type CriteriaFlowState =
  | 'idle'
  | 'loading'
  | 'criteria_displayed'
  | 'exported'
  | 'error';

/**
 * Request parameters for criteria generation
 */
export interface CriteriaRequest {
  /** Category ID to generate criteria for */
  categoryId: string;

  /** Optional hotel ID for personalization */
  hotelId?: string;

  /** Whether to include AI reasoning in response (Phase 1) */
  includeReasoning?: boolean;
}

/**
 * PDF Export Types
 */
export interface PDFExportOptions {
  /** Include criterion descriptions in PDF */
  includeDescriptions: boolean;

  /** Include importance levels in PDF */
  includeImportance: boolean;

  /** Include emoji icons in PDF */
  includeIcons: boolean;

  /** Custom filename for the PDF */
  fileName?: string;
}

/**
 * Result from PDF export operation
 */
export interface PDFExportResult {
  /** Whether the export was successful */
  success: boolean;

  /** PDF file as Blob (for download) */
  blob?: Blob;

  /** Generated filename */
  fileName?: string;

  /** Error message if success is false */
  error?: string;
}
