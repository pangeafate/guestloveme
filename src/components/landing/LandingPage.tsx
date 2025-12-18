/**
 * LandingPage Component - Main Orchestrator
 *
 * Composes all landing page sections into a cohesive user experience.
 * Manages form state and submission handling.
 *
 * @see SP_001_Foundation_Landing_Page.md - Section 6 (Landing Page Orchestrator)
 * @see SP_002_Hotel_Identification_Flow.md - Integration with hotel flow
 *
 * Architecture:
 * - Composition: Combines HeroSection, ThreePillarsDisplay, AnimatedInputs
 * - State Management: Hotel name and city form state, flow visibility
 * - Form Handling: Validation and submission
 * - Responsive: Full-width sections with proper spacing
 *
 * Page Flow:
 * 1. Hero Section: Captures attention, explains value
 * 2. Three Pillars: Educates about analysis dimensions
 * 3. Input Form: Collects hotel information
 * 4. Hotel Identification Flow: Confirms hotel (SP_002)
 * 5. Category Discovery Flow: Identifies category (SP_003)
 * 6. Criteria Management Flow: Displays category-specific criteria (SP_004)
 * 7. Evaluation Matrix & Recommendations: Shows performance analysis (SP_006)
 *
 * @example
 * // In App.tsx
 * import { LandingPage } from '@/components/landing/LandingPage';
 *
 * function App() {
 *   return <LandingPage />;
 * }
 */

import { useState } from 'react';
import { HeroSection } from './HeroSection';
import { ThreePillarsDisplay } from './ThreePillarsDisplay';
import { AnimatedInputs } from './AnimatedInputs';
import { HotelIdentificationFlow } from '@/components/hotel/HotelIdentificationFlow';
import { CategoryDiscoveryFlow } from '@/components/category/CategoryDiscoveryFlow';
import { CriteriaManagementFlow } from '@/components/criteria/CriteriaManagementFlow';
import { EvaluationFlow } from '@/components/evaluation/EvaluationFlow';
import type { Hotel } from '@/types/hotel.types';
import type { Category } from '@/types/category.types';
import type { Criterion } from '@/types/criteria.types';

export const LandingPage = () => {
  // Flow state management
  const [showHotelFlow, setShowHotelFlow] = useState(false);
  const [showCategoryFlow, setShowCategoryFlow] = useState(false);
  const [showCriteriaFlow, setShowCriteriaFlow] = useState(false);
  const [showEvaluationFlow, setShowEvaluationFlow] = useState(false);
  const [confirmedHotel, setConfirmedHotel] = useState<Hotel | null>(null);
  const [confirmedCategory, setConfirmedCategory] = useState<Category | null>(null);
  const [confirmedCriteria, setConfirmedCriteria] = useState<Criterion[] | null>(null);
  const [searchQuery, setSearchQuery] = useState<{
    hotelName: string;
    city: string;
  } | null>(null);

  /**
   * Handles form submission from AnimatedInputs
   * Triggers hotel identification flow
   */
  const handleFormSubmit = (data: { hotelName: string; city: string }) => {
    console.log('🏨 Starting hotel search:', data);
    setSearchQuery(data);
    setShowHotelFlow(true);
  };

  /**
   * Handles hotel confirmation from HotelIdentificationFlow
   * Transitions to category discovery flow (SP_003)
   *
   * @param hotel - Confirmed hotel data
   */
  const handleHotelConfirmed = (hotel: Hotel) => {
    setConfirmedHotel(hotel);
    setShowHotelFlow(false);
    setShowCategoryFlow(true);

    console.log('✅ Hotel Confirmed:', hotel);
    console.log('───────────────────────────');
    console.log('Hotel ID:', hotel.id);
    console.log('Full Name:', hotel.fullName);
    console.log('Address:', `${hotel.address.street}, ${hotel.address.city}, ${hotel.address.state}`);
    console.log('Website:', hotel.website);
    console.log('───────────────────────────');
  };

  /**
   * Handles category confirmation from CategoryDiscoveryFlow
   * Transitions to criteria management flow (SP_004)
   *
   * @param category - Confirmed category data
   */
  const handleCategoryConfirmed = (category: Category) => {
    setConfirmedCategory(category);
    setShowCategoryFlow(false);
    setShowCriteriaFlow(true);

    console.log('✅ Category Confirmed:', category);
    console.log('───────────────────────────');
    console.log('Category ID:', category.id);
    console.log('Category Name:', category.name);
    console.log('Confidence:', `${(category.confidence * 100).toFixed(0)}%`);
    console.log('───────────────────────────');
  };

  /**
   * Handles criteria review completion from CriteriaManagementFlow
   * Transitions to evaluation matrix flow (SP_006)
   *
   * @param criteria - Reviewed criteria data
   */
  const handleCriteriaReviewed = (criteria: Criterion[]) => {
    setConfirmedCriteria(criteria);
    setShowCriteriaFlow(false);
    setShowEvaluationFlow(true);

    console.log('✅ Criteria Reviewed:', criteria.length, 'criteria');
    console.log('───────────────────────────');
    console.log('High Importance:', criteria.filter(c => c.importance === 'high').length);
    console.log('Medium Importance:', criteria.filter(c => c.importance === 'medium').length);
    console.log('Low Importance:', criteria.filter(c => c.importance === 'low').length);
    console.log('───────────────────────────');
  };

  /**
   * Handles evaluation completion from EvaluationFlow
   * Resets the entire flow to start over
   */
  const handleEvaluationComplete = () => {
    console.log('✅ Evaluation Complete');
    console.log('───────────────────────────');
    console.log('Resetting flow to start over');
    console.log('───────────────────────────');

    // Reset all state to start over
    setShowEvaluationFlow(false);
    setShowCriteriaFlow(false);
    setShowCategoryFlow(false);
    setShowHotelFlow(false);
    setConfirmedCriteria(null);
    setConfirmedCategory(null);
    setConfirmedHotel(null);
    setSearchQuery(null);
  };

  // If evaluation flow is active, show evaluation matrix & recommendations
  if (showEvaluationFlow && confirmedHotel && confirmedCategory && confirmedCriteria) {
    return (
      <EvaluationFlow
        hotel={confirmedHotel}
        category={confirmedCategory}
        criteria={confirmedCriteria}
        onComplete={handleEvaluationComplete}
      />
    );
  }

  // If criteria flow is active, show criteria management
  if (showCriteriaFlow && confirmedHotel && confirmedCategory) {
    return (
      <CriteriaManagementFlow
        hotel={confirmedHotel}
        category={confirmedCategory}
        onProceedToEvaluation={handleCriteriaReviewed}
      />
    );
  }

  // If category flow is active, show category discovery
  if (showCategoryFlow && confirmedHotel) {
    return (
      <CategoryDiscoveryFlow
        hotel={confirmedHotel}
        onCategoryConfirmed={handleCategoryConfirmed}
      />
    );
  }

  // If hotel flow is active, show hotel identification
  if (showHotelFlow && searchQuery) {
    return (
      <HotelIdentificationFlow
        onHotelConfirmed={handleHotelConfirmed}
        initialQuery={searchQuery}
      />
    );
  }

  // Otherwise, show the landing page
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section - First impression */}
      <HeroSection />

      {/* Animated Inputs - Data collection (right after hero) */}
      <AnimatedInputs onSubmit={handleFormSubmit} />

      {/* Three Pillars Display - Education */}
      <ThreePillarsDisplay />

      {/* Future sections (not in SP_001):
       * - Testimonials
       * - FAQ
       * - Footer
       */}
    </main>
  );
};
