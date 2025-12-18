/**
 * HeroSection Component - Landing Page Element 1
 *
 * The first impression section that clearly communicates the product's value proposition.
 * Introduces users to the three pillars of hotel analysis.
 *
 * @see SP_001_Foundation_Landing_Page.md - Section 3 (Hero Section)
 * @see DESIGN_GUIDELINES.md - Typography scale and spacing
 *
 * Design Specifications:
 * - Layout: Center-aligned content with max-width container
 * - Typography: H1 with responsive scaling (32px → 48px → 64px)
 * - Spacing: Generous vertical padding (py-20 → py-32)
 * - Animation: Fade-in with framer-motion
 *
 * Content Structure:
 * - H1: "Know where your hotel stands online"
 * - Subheading: Explains the three analysis pillars
 * - CTA Button: Primary action (yellow neobrutalism button)
 *
 * Responsive Behavior:
 * - Mobile (< 768px): Single column, smaller text
 * - Tablet (768px+): Larger text, more spacing
 * - Desktop (1280px+): Maximum text size
 *
 * @example
 * <HeroSection />
 */

import { motion } from 'framer-motion';

export const HeroSection = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="w-full px-4 py-20 md:px-8 md:py-32 bg-gray-50"
    >
      <div className="w-container mx-auto flex flex-col items-center gap-8 text-center">
        {/* H1 Heading - Responsive typography */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold max-w-[900px] text-balance">
          Guestlove.me will improve your hotel occupancy and services utilization
        </h1>

        {/* Subheading - Explains value proposition */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl max-w-[600px] text-gray-700 leading-relaxed"
        >
          We scan your niche and identify easy wins that attract guests.
        </motion.p>
      </div>
    </motion.section>
  );
};
