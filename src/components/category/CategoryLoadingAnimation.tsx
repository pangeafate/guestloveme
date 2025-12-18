/**
 * CategoryLoadingAnimation Component - SP_003
 *
 * Engaging 3-second loading animation while analyzing hotel category.
 * Displays rotating messages and a progress bar using framer-motion.
 *
 * @see 00_IMPLEMENTATION/SPRINTS/SP_003_Category_Discovery_Evidence.md
 * @see DESIGN_GUIDELINES.md - Animation Principles
 *
 * Design Specifications:
 * - Duration: 3 seconds
 * - Progress bar fills smoothly from 0% to 100%
 * - Messages rotate every 0.8s
 * - Neobrutalism styling: 4px borders, 8px shadow
 * - Card-based layout with centered content
 *
 * Animation States:
 * 1. "Analyzing hotel category..." (0-0.8s)
 * 2. "Searching online presence..." (0.8-1.6s)
 * 3. "Reviewing guest feedback..." (1.6-2.4s)
 * 4. "Identifying positioning..." (2.4-3s)
 *
 * @example
 * <CategoryLoadingAnimation
 *   hotelName="Grand Palace Hotel"
 *   hotelWebsite="https://grandpalacehotel.com"
 * />
 */

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search } from 'lucide-react';
import { Card } from '@/components/shared/Card';

interface CategoryLoadingAnimationProps {
  /**
   * Name of the hotel being analyzed
   */
  hotelName: string;
  /**
   * Optional hotel website URL for context
   */
  hotelWebsite?: string;
}

const MESSAGES = [
  'Analyzing hotel category...',
  'Searching online presence...',
  'Reviewing guest feedback...',
  'Identifying positioning...',
];

const MESSAGE_DURATION = 800; // 0.8 seconds per message

export const CategoryLoadingAnimation: React.FC<CategoryLoadingAnimationProps> = ({
  hotelName,
  hotelWebsite,
}) => {
  const [currentMessageIndex, setCurrentMessageIndex] = React.useState(0);

  // Rotate messages every 0.8s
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
        {/* Search Icon */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="flex items-center justify-center mb-6"
        >
          <div className="p-4 bg-accent-yellow border-2 border-black rounded-base">
            <Search className="w-8 h-8 text-black" />
          </div>
        </motion.div>

        {/* Hotel Name Display */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="text-center mb-8"
        >
          <h2 className="text-2xl md:text-3xl font-heading font-bold mb-2">
            {hotelName}
          </h2>
          {hotelWebsite && (
            <p className="text-sm text-gray-500 break-all">{hotelWebsite}</p>
          )}
        </motion.div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="w-full h-4 bg-secondary-background border-2 border-black rounded-base overflow-hidden">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{
                duration: 3,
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
