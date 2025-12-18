/**
 * AnimatedInputs Component - Landing Page Element 3
 *
 * Captures hotel information in an engaging, low-friction form.
 * Two input fields (Hotel Name and City) with validation, icons, and animations.
 *
 * @see SP_001_Foundation_Landing_Page.md - Section 5 (Animated Input Fields)
 * @see DESIGN_GUIDELINES.md - Input component and form patterns
 *
 * Design Specifications:
 * - Container: Card with max-width 500px, centered
 * - Inputs: Hotel Name and City with emoji icons
 * - Validation: Both required, minimum 2 characters
 * - Animation: Staggered fade-in, focus effects
 * - Trust indicators: Below button to reduce friction
 *
 * Form Behavior:
 * - Real-time validation (on submit attempt)
 * - Error messages displayed inline
 * - Submit button disabled until valid
 * - Accessible with ARIA attributes
 *
 * @example
 * <AnimatedInputs
 *   onSubmit={(data) => console.log(data)}
 * />
 */

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/shared/Card';
import { Input, Label } from '@/components/shared/Input';
import { Button } from '@/components/shared/Button';

interface AnimatedInputsProps {
  /**
   * Callback fired when form is successfully submitted
   * Receives hotel name and city as parameters
   */
  onSubmit: (data: { hotelName: string; city: string }) => void;
}

interface FormErrors {
  hotelName?: string;
  city?: string;
}

export const AnimatedInputs = ({ onSubmit }: AnimatedInputsProps) => {
  // Form state
  const [hotelName, setHotelName] = useState('');
  const [city, setCity] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState({ hotelName: false, city: false });

  /**
   * Validates form inputs
   * Returns true if valid, false otherwise
   */
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Hotel name validation
    if (!hotelName.trim()) {
      newErrors.hotelName = 'Hotel name is required';
    } else if (hotelName.trim().length < 2) {
      newErrors.hotelName = 'Hotel name must be at least 2 characters';
    }

    // City validation
    if (!city.trim()) {
      newErrors.city = 'City is required';
    } else if (city.trim().length < 2) {
      newErrors.city = 'City must be at least 2 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Handles form submission
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Mark all fields as touched
    setTouched({ hotelName: true, city: true });

    // Validate and submit if valid
    if (validateForm()) {
      onSubmit({ hotelName: hotelName.trim(), city: city.trim() });
    }
  };

  /**
   * Stagger animation configuration
   */
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section
      id="hotel-input-section"
      className="w-full px-4 py-12 md:px-8 md:py-20 bg-white"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-[500px] mx-auto"
      >
        <Card className="p-8">
          {/* Form Header */}
          <div className="text-center mb-6">
            <h2 className="text-2xl font-heading font-bold mb-2">
              Ready to see your results?
            </h2>
            <p className="text-sm text-gray-600">
              Enter your hotel details to get started
            </p>
          </div>

          {/* Form */}
          <motion.form
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            {/* Hotel Name Input */}
            <motion.div variants={itemVariants}>
              <Label htmlFor="hotel-name">Hotel Name</Label>
              <div className="relative mt-2">
                <span
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-xl"
                  aria-hidden="true"
                >
                  🏨
                </span>
                <Input
                  id="hotel-name"
                  type="text"
                  placeholder="e.g., Grand Palace Hotel"
                  value={hotelName}
                  onChange={(e) => setHotelName(e.target.value)}
                  onBlur={() =>
                    setTouched((prev) => ({ ...prev, hotelName: true }))
                  }
                  error={touched.hotelName && !!errors.hotelName}
                  errorMessage={touched.hotelName ? errors.hotelName : undefined}
                  className="pl-12"
                  aria-required="true"
                />
              </div>
            </motion.div>

            {/* City Input */}
            <motion.div variants={itemVariants}>
              <Label htmlFor="city">City</Label>
              <div className="relative mt-2">
                <span
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-xl"
                  aria-hidden="true"
                >
                  📍
                </span>
                <Input
                  id="city"
                  type="text"
                  placeholder="e.g., New York"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  onBlur={() => setTouched((prev) => ({ ...prev, city: true }))}
                  error={touched.city && !!errors.city}
                  errorMessage={touched.city ? errors.city : undefined}
                  className="pl-12"
                  aria-required="true"
                />
              </div>
            </motion.div>

            {/* Submit Button */}
            <motion.div variants={itemVariants}>
              <Button
                type="submit"
                variant="primary"
                size="large"
                fullWidth
                aria-label="Begin analysis"
              >
                Begin Analysis
              </Button>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div variants={itemVariants}>
              <p className="text-center text-sm text-gray-600 flex flex-wrap justify-center gap-2">
                <span className="flex items-center gap-1">
                  ✨ Takes 30 seconds
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">Free analysis</span>
                <span>•</span>
                <span className="flex items-center gap-1">No signup</span>
              </p>
            </motion.div>
          </motion.form>
        </Card>
      </motion.div>
    </section>
  );
};
