/**
 * Hotel Service - SP_002: Hotel Identification Flow
 *
 * Handles hotel search and identification using mock data.
 * In Phase 0, this uses a JSON file for realistic data simulation.
 * In Phase 1+, this will integrate with n8n workflows for real AI search.
 *
 * @see SP_002_Hotel_Identification_Flow.md
 */

import hotelData from '@/data/mock/hotelIdentification.json';
import type { Hotel, HotelSearchResult } from '@/types/hotel.types';

/**
 * Search for hotels by name and city (mock implementation)
 * Simulates 2-second API delay for realistic loading experience
 *
 * @param hotelName - Name of the hotel to search for
 * @param city - City where the hotel is located
 * @returns Promise resolving to search results with hotels, match type, and query
 *
 * @example
 * const result = await searchHotels('Grand Palace Hotel', 'New York');
 * if (result.matchType === 'single') {
 *   // Show confirmation card with result.results[0]
 * }
 */
export const searchHotels = async (
  hotelName: string,
  city: string
): Promise<HotelSearchResult> => {
  // Simulate API delay (2 seconds for loading animation)
  await new Promise((resolve) => setTimeout(resolve, 2000));

  // Normalize search query for case-insensitive matching
  const normalizedQuery = {
    hotelName: hotelName.trim().toLowerCase(),
    city: city.trim().toLowerCase(),
  };

  // Find matching search in mock data
  const match = hotelData.searches.find((search) => {
    const mockQuery = {
      hotelName: search.query.hotelName.toLowerCase(),
      city: search.query.city.toLowerCase(),
    };
    return (
      mockQuery.hotelName === normalizedQuery.hotelName &&
      mockQuery.city === normalizedQuery.city
    );
  });

  if (match) {
    return {
      results: match.results as Hotel[],
      matchType: match.matchType as 'single' | 'multiple' | 'no_results',
      query: {
        hotelName,
        city,
      },
    };
  }

  // Default: return single generic result for any unmatched query
  // This ensures the demo always works even with arbitrary inputs
  return {
    results: [
      {
        id: 'hotel_default',
        name: hotelName,
        fullName: `${hotelName}`,
        address: {
          street: '123 Main Street',
          city: city,
          state: 'XX',
          zip: '00000',
          country: 'USA',
        },
        website: `https://www.${hotelName.toLowerCase().replace(/\s/g, '')}.com`,
        rating: 4.0,
        reviewCount: 100,
        phone: '+1 (555) 000-0000',
        imageUrl: null,
        confidence: 'medium',
      },
    ],
    matchType: 'single',
    query: {
      hotelName,
      city,
    },
  };
};
