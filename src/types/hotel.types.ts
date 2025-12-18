/**
 * Hotel Types - Type definitions for hotel identification flow
 *
 * @see 00_IMPLEMENTATION/SPRINTS/SP_002_Hotel_Identification_Flow.md
 */

export interface Hotel {
  id: string;
  name: string;
  fullName: string;
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
    country: string;
  };
  website: string;
  rating?: number;
  reviewCount?: number;
  phone?: string;
  imageUrl?: string | null;
  confidence?: 'high' | 'medium' | 'low';
}

export interface HotelSearchResult {
  results: Hotel[];
  matchType: 'single' | 'multiple' | 'no_results';
  query: {
    hotelName: string;
    city: string;
  };
}

export type HotelFlowState =
  | 'idle'
  | 'loading'
  | 'single_match'
  | 'multiple_matches'
  | 'no_results'
  | 'confirmed'
  | 'error';

export interface HotelIdentificationFlowState {
  state: HotelFlowState;
  searchQuery: {
    hotelName: string;
    city: string;
  };
  results: Hotel[];
  selectedHotel: Hotel | null;
  error: string | null;
}
