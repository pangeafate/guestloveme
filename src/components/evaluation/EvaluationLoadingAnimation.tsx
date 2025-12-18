/**
 * EvaluationLoadingAnimation Component - SP_006
 *
 * Engaging 3-second loading animation while evaluating hotel criteria.
 * Displays rotating messages and a progress bar using framer-motion.
 *
 * @see 00_IMPLEMENTATION/SPRINTS/SP_006_Evaluation_System.md
 * @see DESIGN_GUIDELINES.md - Animation Principles
 *
 * Design Specifications:
 * - Duration: 3 seconds
 * - Progress bar fills smoothly from 0% to 100%
 * - Messages rotate every 0.75s
 * - Neobrutalism styling: 4px borders, 8px shadow
 * - Card-based layout with centered content
 * - Assessment icon (clipboard check)
 *
 * Animation States:
 * 1. "Analyzing online presence..." (0-0.75s)
 * 2. "Gathering evidence from reviews..." (0.75-1.5s)
 * 3. "Evaluating criteria performance..." (1.5-2.25s)
 * 4. "Generating recommendations..." (2.25-3s)
 *
 * @example
 * <EvaluationLoadingAnimation
 *   hotelName="Grand Plaza Hotel"
 *   categoryName="Conference Hotel"
 * />
 */

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ClipboardCheck } from 'lucide-react';
import { Card } from '@/components/shared/Card';

interface EvaluationLoadingAnimationProps {
  /**
   * Name of the hotel being evaluated
   */
  hotelName: string;

  /**
   * Name of the category for context
   */
  categoryName: string;
}

const MESSAGES = [
  'Evaluating criteria...',
  'Analyzing evidence...',
  'Generating recommendations...',
];

const MESSAGE_DURATION = 3000 / 3; // 3 seconds divided by 3 messages (1000ms each)

export const EvaluationLoadingAnimation: React.FC<EvaluationLoadingAnimationProps> = ({
  hotelName,
  categoryName,
}) => {
  const [currentMessageIndex, setCurrentMessageIndex] = React.useState(0);

  // Rotate messages every 0.75s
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
        {/* Clipboard Check Icon */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="flex items-center justify-center mb-6"
        >
          <div className="p-4 bg-accent-blue border-2 border-black rounded-base">
            <ClipboardCheck className="w-8 h-8 text-black" />
          </div>
        </motion.div>

        {/* Hotel & Category Display */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="text-center mb-8"
        >
          <h2 className="text-2xl md:text-3xl font-heading font-bold mb-2">
            {hotelName}
          </h2>
          <p className="text-sm text-gray-600">
            Evaluating {categoryName} criteria
          </p>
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
              className="h-full bg-accent-blue"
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
