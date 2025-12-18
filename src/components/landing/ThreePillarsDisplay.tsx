/**
 * ThreePillarsDisplay Component - Landing Page Element 2
 *
 * Educates users about the three dimensions of hotel online analysis.
 * Uses a responsive grid layout that stacks on mobile and displays in 3 columns on tablet+.
 *
 * @see SP_001_Foundation_Landing_Page.md - Section 4 (Three Pillars Display)
 * @see DESIGN_GUIDELINES.md - Card patterns and grid systems
 *
 * Design Specifications:
 * - Layout: 1 column (mobile) → 3 columns (tablet+)
 * - Cards: Emphasis borders (4px), center-aligned text
 * - Spacing: 24px gap between cards (gap-6)
 * - Animation: Staggered fade-in with framer-motion
 *
 * The Three Pillars:
 * 1. Visibility: Discoverability across search and booking platforms
 * 2. Value Proposition: Clear communication of unique selling points
 * 3. Value for Money: Perceived value and price transparency
 *
 * Responsive Behavior:
 * - Mobile (< 768px): Cards stack vertically
 * - Tablet (768px+): 3-column grid
 * - Desktop: Maintains 3-column layout with max container width
 *
 * @example
 * <ThreePillarsDisplay />
 */

import { motion } from 'framer-motion';
import { Card, CardTitle, CardContent } from '@/components/shared/Card';

interface Pillar {
  id: number;
  icon: string;
  title: string;
  description: string;
}

const pillars: Pillar[] = [
  {
    id: 1,
    icon: '🔍',
    title: 'Visibility',
    description: 'Guests to you',
  },
  {
    id: 2,
    icon: '💎',
    title: 'Value Proposition',
    description: 'How it resonates with the guests',
  },
  {
    id: 3,
    icon: '💰',
    title: 'Value for Money',
    description:
      'How do you stand against your competition and the market in the eyes of a guest',
  },
];

export const ThreePillarsDisplay = () => {
  /**
   * Stagger animation for cards
   * Each card fades in with a slight delay after the previous one
   */
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2, // 200ms delay between each card
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section className="w-full px-4 py-12 md:px-8 md:py-20 bg-gray-50">
      <div className="w-container mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
            How it works
          </h2>
          <p className="text-lg text-gray-700 max-w-[700px] mx-auto">
            The three pillars of occupancy
          </p>
        </motion.div>

        {/* Three Pillars Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {pillars.map((pillar) => (
            <motion.div key={pillar.id} variants={cardVariants}>
              <Card
                emphasis
                className="h-full text-center items-center p-8 hover:translate-y-[-4px] transition-transform duration-200"
              >
                {/* Icon */}
                <div className="text-6xl mb-4" aria-hidden="true">
                  {pillar.icon}
                </div>

                {/* Title */}
                <CardTitle className="text-2xl mb-4">{pillar.title}</CardTitle>

                {/* Description */}
                <CardContent>
                  <p className="text-base text-gray-700 leading-relaxed">
                    {pillar.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
