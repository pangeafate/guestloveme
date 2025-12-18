/**
 * PDFExportButton Component - SP_004
 *
 * Button to export criteria as PDF document.
 * Phase 0: Shows placeholder alert
 * Phase 1: Will generate professional PDF with branding
 *
 * Features:
 * - Yellow neobrutalism button styling
 * - Document/file icon indicator
 * - Loading states for async export
 * - Error handling with user feedback
 *
 * @see 00_IMPLEMENTATION/SPRINTS/SP_004_Criteria_Management.md
 */

import * as React from 'react';
import { FileText, Download, AlertCircle } from 'lucide-react';
import { Button } from '@/components/shared/Button';
import { Criterion } from '@/types/criteria.types';
import { Hotel } from '@/types/hotel.types';
import { Category } from '@/types/category.types';

interface PDFExportButtonProps {
  /** Array of criteria to export */
  criteria: Criterion[];
  /** Hotel information for PDF header */
  hotel: Hotel;
  /** Category information for PDF context */
  category: Category;
  /** Callback when export starts */
  onExportStart?: () => void;
  /** Callback when export completes successfully */
  onExportComplete?: (blob: Blob) => void;
  /** Callback when export fails */
  onExportError?: (error: Error) => void;
}

type ExportState = 'idle' | 'loading' | 'success' | 'error';

export const PDFExportButton: React.FC<PDFExportButtonProps> = ({
  criteria,
  hotel,
  category,
  onExportStart,
  onExportComplete,
  onExportError,
}) => {
  const [exportState, setExportState] = React.useState<ExportState>('idle');
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  // Reset success state after 3 seconds
  React.useEffect(() => {
    if (exportState === 'success') {
      const timer = setTimeout(() => {
        setExportState('idle');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [exportState]);

  const handleExport = async () => {
    try {
      setExportState('loading');
      setErrorMessage(null);

      // Call optional callback
      onExportStart?.();

      // PHASE 0: Show placeholder alert
      // In Phase 1, this will be replaced with actual PDF generation
      await new Promise((resolve) => setTimeout(resolve, 500)); // Simulate async

      alert(
        `📄 PDF Export - Coming in Phase 1!\n\n` +
        `This will generate a professional PDF containing:\n\n` +
        `• Hotel: ${hotel.fullName}\n` +
        `• Category: ${category.name}\n` +
        `• ${criteria.length} evaluation criteria\n` +
        `• Importance levels and descriptions\n\n` +
        `For now, you can review criteria on screen.`
      );

      setExportState('success');

      // In Phase 1, this would be:
      // const blob = await generatePDF(criteria, hotel, category);
      // onExportComplete?.(blob);

    } catch (error) {
      const err = error instanceof Error ? error : new Error('PDF export failed');
      setErrorMessage(err.message);
      setExportState('error');
      onExportError?.(err);

      console.error('PDF export error:', err);
    }
  };

  // Button content based on state
  const getButtonContent = () => {
    switch (exportState) {
      case 'loading':
        return (
          <>
            <Download className="w-5 h-5 animate-bounce" />
            <span>Generating PDF...</span>
          </>
        );
      case 'success':
        return (
          <>
            <FileText className="w-5 h-5" />
            <span>PDF Ready!</span>
          </>
        );
      case 'error':
        return (
          <>
            <AlertCircle className="w-5 h-5" />
            <span>Export Failed - Retry</span>
          </>
        );
      default:
        return (
          <>
            <FileText className="w-5 h-5" />
            <span className="hidden sm:inline">Export Criteria</span>
            <span className="sm:hidden">Export</span>
            <span className="hidden md:inline">(PDF)</span>
          </>
        );
    }
  };

  return (
    <div className="flex flex-col items-start gap-2">
      <Button
        variant="primary"
        size="medium"
        onClick={handleExport}
        disabled={exportState === 'loading'}
        className="w-full sm:w-auto"
        aria-label="Export criteria as PDF document"
      >
        {getButtonContent()}
      </Button>

      {/* Error message */}
      {exportState === 'error' && errorMessage && (
        <p className="text-sm text-red-600 flex items-center gap-1">
          <AlertCircle className="w-4 h-4" />
          {errorMessage}
        </p>
      )}
    </div>
  );
};
