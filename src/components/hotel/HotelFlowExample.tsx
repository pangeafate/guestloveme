/**
 * HotelFlowExample Component - Demo/Testing Component
 *
 * Example implementation showing how HotelLoadingAnimation and
 * HotelConfirmationCard work together in a complete flow.
 *
 * This is a reference implementation for testing and can be used
 * as a starting point for the full HotelIdentificationFlow component.
 *
 * @see 00_IMPLEMENTATION/SPRINTS/SP_002_Hotel_Identification_Flow.md
 *
 * @example
 * // Import in a page or route
 * import { HotelFlowExample } from '@/components/hotel/HotelFlowExample';
 *
 * <HotelFlowExample />
 */

import * as React from 'react';
import { HotelLoadingAnimation } from './HotelLoadingAnimation';
import { HotelConfirmationCard } from './HotelConfirmationCard';
import { Hotel } from '@/types/hotel.types';

type FlowState = 'loading' | 'confirmation' | 'confirmed';

export const HotelFlowExample: React.FC = () => {
  const [state, setState] = React.useState<FlowState>('loading');
  const [hotel, setHotel] = React.useState<Hotel | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);

  // Mock hotel data
  const mockHotel: Hotel = {
    id: 'hotel_001',
    name: 'Grand Palace Hotel',
    fullName: 'Grand Palace Hotel New York',
    address: {
      street: '123 Main Street',
      city: 'New York',
      state: 'NY',
      zip: '10001',
      country: 'USA',
    },
    website: 'https://www.grandpalacehotelny.com',
    rating: 4.5,
    reviewCount: 245,
    phone: '+1 (212) 555-0123',
    imageUrl: null,
    confidence: 'high',
  };

  // Simulate hotel search (2 seconds)
  React.useEffect(() => {
    if (state === 'loading') {
      const timer = setTimeout(() => {
        setHotel(mockHotel);
        setState('confirmation');
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [state]);

  // Handle confirm action
  const handleConfirm = () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setState('confirmed');
      setIsLoading(false);
      console.log('Hotel confirmed:', hotel);
      // In real app: navigate to next step (category analysis)
      alert('Hotel confirmed! Next: Category identification (SP_003)');
    }, 1000);
  };

  // Handle regenerate action
  const handleRegenerate = () => {
    setIsLoading(true);
    // Simulate reset
    setTimeout(() => {
      setHotel(null);
      setState('loading');
      setIsLoading(false);
      console.log('Searching again...');
    }, 500);
  };

  // Loading state
  if (state === 'loading') {
    return (
      <HotelLoadingAnimation
        hotelName="Grand Palace Hotel"
        city="New York"
      />
    );
  }

  // Confirmation state
  if (state === 'confirmation' && hotel) {
    return (
      <HotelConfirmationCard
        hotel={hotel}
        onConfirm={handleConfirm}
        onRegenerate={handleRegenerate}
        isLoading={isLoading}
      />
    );
  }

  // Confirmed state
  if (state === 'confirmed') {
    return (
      <div className="min-h-screen w-full flex items-center justify-center px-4 py-12 bg-white">
        <div className="text-center">
          <h2 className="text-3xl font-heading font-bold mb-4">
            Hotel Confirmed!
          </h2>
          <p className="text-lg text-gray-600 mb-6">
            Next: Category identification flow (SP_003)
          </p>
          <button
            onClick={() => {
              setHotel(null);
              setState('loading');
            }}
            className="px-6 py-3 bg-accent-yellow border-2 border-black rounded-base shadow-shadow font-base font-semibold hover:translate-x-[8px] hover:translate-y-[8px] hover:shadow-none transition-all"
          >
            Test Again
          </button>
        </div>
      </div>
    );
  }

  return null;
};
