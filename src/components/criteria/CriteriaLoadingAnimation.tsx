/**
 * CriteriaLoadingAnimation Component - SP_004
 *
 * Engaging 2-second loading animation while generating criteria.
 * Displays rotating messages and a progress bar using framer-motion.
 *
 * @see 00_IMPLEMENTATION/SPRINTS/SP_004_Criteria_Management.md
 * @see DESIGN_GUIDELINES.md - Animation Principles
 *
 * Design Specifications:
 * - Duration: 2 seconds
 * - Progress bar fills smoothly from 0% to 100%
 * - Messages rotate every 0.7s
 * - Neobrutalism styling: 4px borders, 8px shadow
 * - Card-based layout with centered content
 * - Clipboard/list icon instead of search icon
 *
 * Animation States:
 * 1. "Generating category criteria..." (0-0.7s)
 * 2. "Analyzing competitive factors..." (0.7-1.4s)
 * 3. "Preparing evaluation framework..." (1.4-2s)
 *
 * @example
 * <CriteriaLoadingAnimation
 *   categoryName="Conference Hotel"
 *   categoryId="conference-hotel"
 * />
 */

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ClipboardList } from 'lucide-react';
import { Card } from '@/components/shared/Card';

interface CriteriaLoadingAnimationProps {
  /**
   * Name of the category being analyzed
   */
  categoryName: string;

  /**
   * Category ID for tracking purposes
   */
  categoryId: string;
}

const MESSAGES = [
  'Generating category criteria...',
  'Analyzing competitive factors...',
  'Preparing evaluation framework...',
];

const MESSAGE_DURATION = 700; // 0.7 seconds per message

export const CriteriaLoadingAnimation: React.FC<CriteriaLoadingAnimationProps> = ({
  categoryName,
  categoryId,
}) => {
  const [currentMessageIndex, setCurrentMessageIndex] = React.useState(0);

  // Rotate messages every 0.7s
  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessageIndex((prev) => {
        if (prev < MESSAGES.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, MESSAGE_DURATION);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen w-full flex items-center justify-center px-4 py-12 bg-white">
      <Card emphasis className="w-full max-w-[600px] p-8 md:p-12">
        {/* Clipboard Icon */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="flex items-center justify-center mb-6"
        >
          <div className="p-4 bg-accent-yellow border-2 border-black rounded-base">
            <ClipboardList className="w-8 h-8 text-black" />
          </div>
        </motion.div>

        {/* Category Name Display */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="text-center mb-8"
        >
          <h2 className="text-2xl md:text-3xl font-heading font-bold mb-2">
            {categoryName}
          </h2>
          <p className="text-sm text-gray-600">Generating evaluation criteria</p>
        </motion.div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="w-full h-4 bg-secondary-background border-2 border-black rounded-base overflow-hidden">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{
                duration: 2,
                ease: 'linear',
              }}
              className="h-full bg-accent-yellow"
            />
          </div>
        </div>

        {/* Rotating Messages */}
        <div className="text-center h-8 relative">
          <AnimatePresence mode="wait">
            <motion.p
              key={currentMessageIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="text-base md:text-lg font-base font-semibold text-gray-700 absolute w-full left-0"
            >
              {MESSAGES[currentMessageIndex]}
            </motion.p>
          </AnimatePresence>
        </div>
      </Card>
    </div>
  );
};
