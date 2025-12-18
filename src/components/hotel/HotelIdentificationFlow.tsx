/**
 * HotelIdentificationFlow Component - SP_002: Hotel Identification Flow
 *
 * Main orchestrator component managing the entire hotel identification flow.
 * Handles state management, flow transitions, and integrates all sub-components.
 *
 * @see SP_002_Hotel_Identification_Flow.md - Section 4 (HotelIdentificationFlow)
 *
 * Flow States:
 * - idle: Initial state (showing input form)
 * - loading: Searching for hotel (2s animation)
 * - single_match: One hotel found - show confirmation
 * - multiple_matches: Multiple hotels - show alternatives
 * - no_results: No hotels found - show error
 * - confirmed: Hotel confirmed - proceed to next step
 * - error: Error occurred - show error message
 *
 * Flow Logic:
 * 1. User submits form (AnimatedInputs) → loading
 * 2. After 2s search:
 *    - 1 result → single_match (confirmation)
 *    - 2+ results → multiple_matches (alternatives)
 *    - 0 results → no_results (error)
 * 3. User confirms → confirmed (callback fired)
 * 4. User regenerates → idle (back to form)
 *
 * @example
 * <HotelIdentificationFlow
 *   onHotelConfirmed={(hotel) => navigateToNextStep(hotel)}
 * />
 */

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle } from 'lucide-react';
import { AnimatedInputs } from '@/components/landing/AnimatedInputs';
import { HotelLoadingAnimation } from './HotelLoadingAnimation';
import { HotelConfirmationCard } from './HotelConfirmationCard';
import { AlternativeHotelsList } from './AlternativeHotelsList';
import { Button } from '@/components/shared/Button';
import { Card } from '@/components/shared/Card';
import { searchHotels } from '@/services/hotelService';
import type { Hotel, HotelFlowState } from '@/types/hotel.types';

interface HotelIdentificationFlowProps {
  /**
   * Callback fired when user confirms hotel selection
   * Receives the confirmed hotel data
   */
  onHotelConfirmed: (hotel: Hotel) => void;

  /**
   * Initial search query to start the flow automatically
   * If provided, skips the idle state and starts searching immediately
   */
  initialQuery?: {
    hotelName: string;
    city: string;
  };
}

export const HotelIdentificationFlow = ({
  onHotelConfirmed,
  initialQuery,
}: HotelIdentificationFlowProps) => {
  // Flow state management - start in loading state if initial query provided
  const [flowState, setFlowState] = useState<HotelFlowState>(
    initialQuery ? 'loading' : 'idle'
  );
  const [searchQuery, setSearchQuery] = useState({
    hotelName: initialQuery?.hotelName || '',
    city: initialQuery?.city || '',
  });
  const [results, setResults] = useState<Hotel[]>([]);
  const [selectedHotel, setSelectedHotel] = useState<Hotel | null>(null);
  const [error, setError] = useState<string | null>(null);

  /**
   * Auto-start search when initial query is provided
   * This allows the flow to be triggered directly from landing page
   */
  useEffect(() => {
    if (initialQuery && flowState === 'loading') {
      const startSearch = async () => {
        try {
          const searchResult = await searchHotels(
            initialQuery.hotelName,
            initialQuery.city
          );

          // Determine flow based on results
          if (searchResult.matchType === 'no_results') {
            setFlowState('no_results');
            setResults([]);
          } else if (searchResult.matchType === 'single') {
            setFlowState('single_match');
            setResults(searchResult.results);
            setSelectedHotel(searchResult.results[0]);
          } else if (searchResult.matchType === 'multiple') {
            setFlowState('multiple_matches');
            setResults(searchResult.results);
          }
        } catch (err) {
          console.error('Error searching for hotel:', err);
          setFlowState('error');
          setError(
            err instanceof Error ? err.message : 'An unexpected error occurred'
          );
        }
      };

      startSearch();
    }
  }, [initialQuery, flowState]);

  /**
   * Handles form submission from AnimatedInputs
   * Initiates hotel search flow
   */
  const handleFormSubmit = async (data: { hotelName: string; city: string }) => {
    setSearchQuery(data);
    setFlowState('loading');
    setError(null);

    try {
      const searchResult = await searchHotels(data.hotelName, data.city);

      // Determine flow based on results
      if (searchResult.matchType === 'no_results') {
        setFlowState('no_results');
        setResults([]);
      } else if (searchResult.matchType === 'single') {
        setFlowState('single_match');
        setResults(searchResult.results);
        setSelectedHotel(searchResult.results[0]);
      } else if (searchResult.matchType === 'multiple') {
        setFlowState('multiple_matches');
        setResults(searchResult.results);
      }
    } catch (err) {
      console.error('Error searching for hotel:', err);
      setFlowState('error');
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    }
  };

  /**
   * Handles hotel selection from alternatives list
   * Transitions to confirmation view
   */
  const handleSelectHotel = (hotel: Hotel) => {
    setSelectedHotel(hotel);
    setFlowState('single_match');
  };

  /**
   * Handles hotel confirmation
   * Fires callback and transitions to confirmed state
   */
  const handleConfirm = () => {
    if (selectedHotel) {
      setFlowState('confirmed');
      onHotelConfirmed(selectedHotel);
    }
  };

  /**
   * Handles regenerate/retry action
   * Returns user to input form
   */
  const handleRegenerate = () => {
    setFlowState('idle');
    setSearchQuery({ hotelName: '', city: '' });
    setResults([]);
    setSelectedHotel(null);
    setError(null);
  };

  /**
   * Render appropriate view based on flow state
   */
  switch (flowState) {
    case 'idle':
      return <AnimatedInputs onSubmit={handleFormSubmit} />;

    case 'loading':
      return (
        <HotelLoadingAnimation
          hotelName={searchQuery.hotelName}
          city={searchQuery.city}
        />
      );

    case 'single_match':
      return selectedHotel ? (
        <HotelConfirmationCard
          hotel={selectedHotel}
          onConfirm={handleConfirm}
          onRegenerate={handleRegenerate}
        />
      ) : null;

    case 'multiple_matches':
      return (
        <AlternativeHotelsList
          hotels={results}
          onSelectHotel={handleSelectHotel}
          onRegenerate={handleRegenerate}
        />
      );

    case 'no_results':
      return (
        <div className="min-h-screen w-full flex items-center justify-center px-4 py-12 bg-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-[600px]"
          >
            <Card className="p-8 md:p-12 text-center">
              {/* Error Icon */}
              <div className="flex justify-center mb-6">
                <div className="p-4 bg-accent-pink border-2 border-black rounded-base">
                  <AlertCircle className="w-8 h-8 text-black" />
                </div>
              </div>

              {/* Error Message */}
              <h2 className="text-2xl md:text-3xl font-heading font-bold mb-4">
                No Hotels Found
              </h2>
              <p className="text-base text-gray-600 mb-8">
                We couldn't find a hotel matching "{searchQuery.hotelName}" in{' '}
                {searchQuery.city}.
                <br />
                Please check your spelling and try again.
              </p>

              {/* Retry Button */}
              <Button
                variant="primary"
                size="large"
                fullWidth
                onClick={handleRegenerate}
              >
                Try Again
              </Button>
            </Card>
          </motion.div>
        </div>
      );

    case 'error':
      return (
        <div className="min-h-screen w-full flex items-center justify-center px-4 py-12 bg-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-[600px]"
          >
            <Card className="p-8 md:p-12 text-center">
              {/* Error Icon */}
              <div className="flex justify-center mb-6">
                <div className="p-4 bg-accent-pink border-2 border-black rounded-base">
                  <AlertCircle className="w-8 h-8 text-black" />
                </div>
              </div>

              {/* Error Message */}
              <h2 className="text-2xl md:text-3xl font-heading font-bold mb-4">
                Something Went Wrong
              </h2>
              <p className="text-base text-gray-600 mb-8">
                {error || 'An unexpected error occurred. Please try again.'}
              </p>

              {/* Retry Button */}
              <Button
                variant="primary"
                size="large"
                fullWidth
                onClick={handleRegenerate}
              >
                Try Again
              </Button>
            </Card>
          </motion.div>
        </div>
      );

    case 'confirmed':
      // This state is transitional - the parent component should navigate away
      return (
        <div className="min-h-screen w-full flex items-center justify-center px-4 py-12 bg-white">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <div className="text-6xl mb-4">✓</div>
            <h2 className="text-2xl md:text-3xl font-heading font-bold">
              Hotel Confirmed
            </h2>
            <p className="text-base text-gray-600 mt-2">
              Proceeding to next step...
            </p>
          </motion.div>
        </div>
      );

    default:
      return null;
  }
};
