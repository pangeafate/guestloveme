# SP_002: Hotel Identification Flow

**Sprint ID**: SP_002
**Sprint Name**: Hotel Identification Flow
**Duration**: 1 week
**Priority**: Critical
**Status**: 🚧 In Progress
**Phase**: Phase 0 - Visual Prototype

---

## Executive Summary

Implement the hotel identification and confirmation flow that allows users to verify their hotel was correctly identified from the name and city inputs. This sprint creates the bridge between the landing page form submission and the category analysis flow.

**Core User Flow**: User enters hotel → Loading animation → Hotel details displayed → User confirms or regenerates

---

## Objectives

1. ✅ Implement hotel search with mock data
2. ✅ Create hotel confirmation card with full details
3. ✅ Add alternative hotel selection (if ambiguous)
4. ✅ Implement retry/regenerate flow
5. ✅ Add engaging loading animation during "search"
6. ✅ Handle edge cases (no results, multiple matches)

---

## User Story

**As a** hotel owner/manager
**I want to** confirm that the AI correctly identified my hotel
**So that** the subsequent analysis is relevant to my actual property

**Acceptance Criteria**:
- Hotel details are displayed clearly (name, address, website)
- I can confirm "Yes, this is my hotel"
- I can regenerate search if wrong hotel
- Alternative hotels are shown if ambiguous
- Loading state is engaging, not frustrating
- Mobile-responsive layout

---

## Component Specifications

### 1. HotelLoadingAnimation.tsx

**Purpose**: Engaging animation during hotel identification (simulated 2-second delay)

**Design**:
```
┌─────────────────────────────────────────────┐
│                                             │
│          🔍  Searching for hotel...         │
│                                             │
│          [===Animated Progress===]          │
│                                             │
│          Analyzing web presence             │
│                                             │
└─────────────────────────────────────────────┘
```

**Props**:
```typescript
interface HotelLoadingAnimationProps {
  hotelName: string;
  city: string;
}
```

**Animation States**:
1. Fade in with search icon
2. Progress bar fills over 2 seconds
3. Loading messages rotate:
   - "Searching for hotel..."
   - "Analyzing web presence..."
   - "Found hotel!"

**Reuse from Donor**: Yes - `ProjectCreationAnimation.tsx` pattern

---

### 2. HotelConfirmationCard.tsx

**Purpose**: Display identified hotel details for user confirmation

**Design**:
```
┌───────────────────────────────────────────────────────────┐
│  Hotel Identified                                         │
│                                                           │
│  ┌─────────────────────────────────────────────────────┐ │
│  │  🏨  Grand Palace Hotel                             │ │
│  │                                                      │ │
│  │  📍  123 Main Street, New York, NY 10001            │ │
│  │  🌐  www.grandpalacehotel.com                       │ │
│  │  ⭐  4.5 stars • 245 reviews                        │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                           │
│  Is this your hotel?                                      │
│                                                           │
│  [✓ Yes, this is my hotel]  [↻ No, search again]        │
│                                                           │
└───────────────────────────────────────────────────────────┘
```

**Props**:
```typescript
interface Hotel {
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
  imageUrl?: string;
}

interface HotelConfirmationCardProps {
  hotel: Hotel;
  onConfirm: () => void;
  onRegenerate: () => void;
  isLoading?: boolean;
}
```

**Styling**:
- Card with 4px emphasis border (neobrutalism)
- 8px hard shadow
- Yellow background for CTA confirm button
- White background for regenerate button
- Hover effects on both buttons
- Icons before each detail (emoji or lucide-react)

**Behavior**:
- Fade-in animation when displayed
- Buttons are disabled during loading
- Clicking "Yes" triggers `onConfirm` callback
- Clicking "No" triggers `onRegenerate` callback and returns to input form

---

### 3. AlternativeHotelsList.tsx

**Purpose**: Show alternative hotel matches if search is ambiguous

**Design**:
```
┌──────────────────────────────────────────────────────┐
│  We found 3 hotels matching your search              │
│  Select the correct one:                             │
│                                                       │
│  ┌────────────────────────────────────────────────┐  │
│  │ 🏨  Grand Palace Hotel                         │  │
│  │     123 Main St, New York, NY                  │  │
│  │     [Select]                                   │  │
│  └────────────────────────────────────────────────┘  │
│                                                       │
│  ┌────────────────────────────────────────────────┐  │
│  │ 🏨  Grand Palace Inn & Suites                  │  │
│  │     456 Broadway, New York, NY                 │  │
│  │     [Select]                                   │  │
│  └────────────────────────────────────────────────┘  │
│                                                       │
│  ┌────────────────────────────────────────────────┐  │
│  │ 🏨  The Palace Hotel Grand                     │  │
│  │     789 5th Ave, New York, NY                  │  │
│  │     [Select]                                   │  │
│  └────────────────────────────────────────────────┘  │
│                                                       │
│  [↻ None of these - Search again]                    │
│                                                       │
└──────────────────────────────────────────────────────┘
```

**Props**:
```typescript
interface AlternativeHotelsListProps {
  hotels: Hotel[];
  onSelectHotel: (hotel: Hotel) => void;
  onRegenerate: () => void;
}
```

**Styling**:
- Grid of hotel cards (1 column mobile, 2 columns tablet, 3 columns desktop)
- Each hotel card is clickable
- Hover effect: card translates up 4px
- Secondary button at bottom for regenerate

**Behavior**:
- Each hotel card is clickable (triggers `onSelectHotel`)
- Selected hotel flows to confirmation
- "Search again" returns to input form

---

### 4. HotelIdentificationFlow.tsx

**Purpose**: Orchestrator component managing the entire hotel identification flow

**States**:
```typescript
type FlowState =
  | 'idle'          // Initial state (showing input form)
  | 'loading'       // Searching for hotel
  | 'single_match'  // One hotel found - show confirmation
  | 'multiple_matches' // Multiple hotels - show alternatives
  | 'no_results'    // No hotels found
  | 'confirmed'     // Hotel confirmed - proceed to next step
  | 'error';        // Error occurred

interface HotelIdentificationFlowState {
  state: FlowState;
  searchQuery: {
    hotelName: string;
    city: string;
  };
  results: Hotel[];
  selectedHotel: Hotel | null;
  error: string | null;
}
```

**Flow Logic**:
1. **idle**: Display `AnimatedInputs` form
2. **loading**: Display `HotelLoadingAnimation` (2s delay)
3. **single_match**: Display `HotelConfirmationCard` with hotel details
4. **multiple_matches**: Display `AlternativeHotelsList` with 2-5 options
5. **no_results**: Display error message with retry button
6. **confirmed**: Trigger navigation to category flow (SP_003)
7. **error**: Display error message with retry button

**Props**:
```typescript
interface HotelIdentificationFlowProps {
  onHotelConfirmed: (hotel: Hotel) => void;
}
```

---

## Mock Data Structure

### hotelIdentification.json

Location: `src/data/mock/hotelIdentification.json`

```json
{
  "searches": [
    {
      "query": {
        "hotelName": "Grand Palace Hotel",
        "city": "New York"
      },
      "results": [
        {
          "id": "hotel_001",
          "name": "Grand Palace Hotel",
          "fullName": "Grand Palace Hotel New York",
          "address": {
            "street": "123 Main Street",
            "city": "New York",
            "state": "NY",
            "zip": "10001",
            "country": "USA"
          },
          "website": "https://www.grandpalacehotelny.com",
          "rating": 4.5,
          "reviewCount": 245,
          "phone": "+1 (212) 555-0123",
          "imageUrl": null,
          "confidence": "high"
        }
      ],
      "matchType": "single"
    },
    {
      "query": {
        "hotelName": "Palace Hotel",
        "city": "San Francisco"
      },
      "results": [
        {
          "id": "hotel_002",
          "name": "The Palace Hotel",
          "fullName": "The Palace Hotel San Francisco",
          "address": {
            "street": "2 New Montgomery Street",
            "city": "San Francisco",
            "state": "CA",
            "zip": "94105",
            "country": "USA"
          },
          "website": "https://www.sfpalace.com",
          "rating": 4.7,
          "reviewCount": 1842,
          "phone": "+1 (415) 512-1111",
          "imageUrl": null,
          "confidence": "high"
        },
        {
          "id": "hotel_003",
          "name": "Palace Inn & Suites",
          "fullName": "Palace Inn & Suites San Francisco",
          "address": {
            "street": "456 Market Street",
            "city": "San Francisco",
            "state": "CA",
            "zip": "94102",
            "country": "USA"
          },
          "website": "https://www.palaceinnsuites.com",
          "rating": 3.8,
          "reviewCount": 342,
          "phone": "+1 (415) 555-7890",
          "imageUrl": null,
          "confidence": "medium"
        },
        {
          "id": "hotel_004",
          "name": "Grand Palace SF",
          "fullName": "Grand Palace Hotel San Francisco",
          "address": {
            "street": "789 Powell Street",
            "city": "San Francisco",
            "state": "CA",
            "zip": "94108",
            "country": "USA"
          },
          "website": "https://www.grandpalacesf.com",
          "rating": 4.2,
          "reviewCount": 567,
          "phone": "+1 (415) 555-4321",
          "imageUrl": null,
          "confidence": "medium"
        }
      ],
      "matchType": "multiple"
    },
    {
      "query": {
        "hotelName": "Nonexistent Hotel",
        "city": "Nowhere"
      },
      "results": [],
      "matchType": "no_results"
    }
  ]
}
```

---

## Services

### src/services/hotelService.ts

**Purpose**: Handle hotel search and identification using mock data

```typescript
import hotelData from '@/data/mock/hotelIdentification.json';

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

/**
 * Search for hotels by name and city (mock implementation)
 * Simulates 2-second API delay
 */
export const searchHotels = async (
  hotelName: string,
  city: string
): Promise<HotelSearchResult> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 2000));

  // Normalize search query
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

  // Default: return single generic result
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
```

---

## Integration with Landing Page

### Update LandingPage.tsx

**Current**: Form submission logs to console and shows alert

**New**: Form submission triggers hotel identification flow

```typescript
// LandingPage.tsx changes

import { useState } from 'react';
import { HotelIdentificationFlow } from '@/components/hotel/HotelIdentificationFlow';
import { Hotel } from '@/services/hotelService';

export const LandingPage = () => {
  const [showHotelFlow, setShowHotelFlow] = useState(false);
  const [confirmedHotel, setConfirmedHotel] = useState<Hotel | null>(null);

  const handleFormSubmit = () => {
    // Trigger hotel identification flow
    setShowHotelFlow(true);
  };

  const handleHotelConfirmed = (hotel: Hotel) => {
    setConfirmedHotel(hotel);
    console.log('Hotel confirmed:', hotel);
    // TODO: Navigate to category flow (SP_003)
    alert(`Hotel confirmed: ${hotel.fullName}\n\nNext: Category identification (SP_003)`);
  };

  if (showHotelFlow) {
    return (
      <HotelIdentificationFlow onHotelConfirmed={handleHotelConfirmed} />
    );
  }

  return (
    <main className="min-h-screen bg-white">
      <HeroSection />
      <ThreePillarsDisplay />
      <AnimatedInputs onSubmit={handleFormSubmit} />
    </main>
  );
};
```

---

## User Flows

### Flow 1: Single Hotel Match (Happy Path)

```
1. User enters "Grand Palace Hotel" + "New York"
2. Clicks "Begin Analysis"
3. [Loading Animation] (2 seconds)
4. [Confirmation Card] displays:
   - Grand Palace Hotel New York
   - 123 Main Street, New York, NY 10001
   - www.grandpalacehotelny.com
   - 4.5 stars • 245 reviews
5. User clicks "✓ Yes, this is my hotel"
6. → Navigate to Category Identification (SP_003)
```

### Flow 2: Multiple Hotels (Disambiguation)

```
1. User enters "Palace Hotel" + "San Francisco"
2. Clicks "Begin Analysis"
3. [Loading Animation] (2 seconds)
4. [Alternatives List] displays 3 hotels:
   - The Palace Hotel (2 New Montgomery St)
   - Palace Inn & Suites (456 Market St)
   - Grand Palace SF (789 Powell St)
5. User clicks [Select] on "The Palace Hotel"
6. [Confirmation Card] displays selected hotel
7. User confirms
8. → Navigate to Category Identification (SP_003)
```

### Flow 3: Wrong Hotel (Retry)

```
1. User enters hotel name + city
2. [Confirmation Card] shows wrong hotel
3. User clicks "↻ No, search again"
4. → Return to input form (AnimatedInputs)
5. User modifies input
6. Retry search
```

### Flow 4: No Results

```
1. User enters "Nonexistent Hotel" + "Nowhere"
2. [Loading Animation]
3. [Error Message] displays:
   "We couldn't find a hotel matching that name and city.
    Please check your spelling and try again."
4. [Try Again Button]
5. → Return to input form
```

---

## Technical Implementation

### Folder Structure

```
src/
├── components/
│   ├── hotel/
│   │   ├── HotelLoadingAnimation.tsx      (NEW)
│   │   ├── HotelConfirmationCard.tsx      (NEW)
│   │   ├── AlternativeHotelsList.tsx      (NEW)
│   │   └── HotelIdentificationFlow.tsx    (NEW - orchestrator)
│   ├── landing/
│   │   └── LandingPage.tsx                (UPDATE)
│   └── shared/
│       └── (existing components)
├── services/
│   └── hotelService.ts                    (NEW)
├── data/
│   └── mock/
│       └── hotelIdentification.json       (NEW)
└── types/
    └── hotel.types.ts                     (NEW)
```

### Type Definitions

**src/types/hotel.types.ts**:
```typescript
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
```

---

## Animations & Transitions

### Loading Animation

**Duration**: 2 seconds
**Style**: Smooth progress bar with rotating messages
**Framer Motion**:
```typescript
const progressVariants = {
  initial: { width: '0%' },
  animate: {
    width: '100%',
    transition: { duration: 2, ease: 'easeInOut' }
  }
};

const messageVariants = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 }
};
```

### Confirmation Card

**Entrance**: Fade + slide up
**Buttons**: Neobrutalism hover (translate + shadow removal)

### Alternatives List

**Entrance**: Staggered fade-in (each card delays 100ms)
**Hover**: Card lifts 4px up

---

## Testing Strategy

### Phase 0 Testing: Visual Verification

**Manual Test Cases**:

1. **Single Match Flow**:
   - Input: "Grand Palace Hotel" + "New York"
   - Verify: Confirmation card displays correct details
   - Verify: Both buttons are functional
   - Verify: Animations are smooth

2. **Multiple Match Flow**:
   - Input: "Palace Hotel" + "San Francisco"
   - Verify: 3 alternative hotels displayed
   - Verify: Can select each hotel
   - Verify: Selection flows to confirmation

3. **Retry Flow**:
   - Confirm wrong hotel → Click "Search again"
   - Verify: Returns to input form
   - Verify: Previous input is cleared
   - Verify: Can submit new search

4. **No Results Flow**:
   - Input: "Nonexistent Hotel" + "Nowhere"
   - Verify: Error message displays
   - Verify: "Try again" returns to input

5. **Responsive Design**:
   - Test on mobile (320px)
   - Test on tablet (768px)
   - Test on desktop (1440px)
   - Verify: Cards stack/grid appropriately
   - Verify: Buttons are touch-friendly

6. **Loading Animation**:
   - Verify: Displays for ~2 seconds
   - Verify: Messages rotate smoothly
   - Verify: Progress bar fills completely

### Phase 1 Testing: Automated (Future)

When n8n integration is added (SP_007+):
- Service tests for `searchHotels()`
- Mock API response handling
- Error boundary testing
- Timeout handling

---

## Success Criteria

### User Experience
- ✅ Loading animation is engaging (not frustrating)
- ✅ Hotel confirmation card is clear and trustworthy
- ✅ Alternative hotels are easy to distinguish
- ✅ Retry flow is intuitive
- ✅ Mobile experience is smooth
- ✅ No confusion about next steps

### Technical
- ✅ Mock data loads correctly
- ✅ 2-second delay simulates realistic API call
- ✅ State management is clean (no race conditions)
- ✅ Animations perform well (60fps)
- ✅ TypeScript types are complete
- ✅ Components are reusable

### Business
- ✅ Users understand they can correct mistakes
- ✅ Flow builds trust in AI accuracy
- ✅ Clear path to next step (category ID)

---

## Donor Component Mapping

### From Clarioo (00_DONOR/)

1. **Loading Animation**:
   - Source: `00_DONOR/src/components/project/ProjectCreationAnimation.tsx`
   - Adapt: Change branding, adjust messaging
   - Reuse: Progress bar pattern, animation timing

2. **Card Layouts**:
   - Source: `00_DONOR/src/components/ui/card.tsx`
   - Adapt: Already created in SP_001
   - Reuse: Card, CardHeader, CardTitle, CardContent patterns

3. **Button Components**:
   - Source: Already created in SP_001 (`Button.tsx`)
   - Reuse: Primary/secondary variants

4. **Modal Patterns**:
   - Source: `00_DONOR/src/components/ui/modal.tsx` (if exists)
   - Note: May not be needed if we use inline cards

---

## Edge Cases

### 1. Empty Input
**Scenario**: User clicks "Begin Analysis" without entering hotel name or city
**Handling**: Already handled by AnimatedInputs validation (SP_001)

### 2. Special Characters
**Scenario**: Hotel name contains apostrophes, accents (e.g., "L'Hôtel")
**Handling**: Normalize in `searchHotels()` function

### 3. Very Long Hotel Names
**Scenario**: Hotel name exceeds card width
**Handling**: Use text-ellipsis or wrap with line breaks

### 4. No Website URL
**Scenario**: Hotel doesn't have a website
**Handling**: Display "No website available" or omit field

### 5. Slow Connection Simulation
**Scenario**: User on slow network
**Handling**: 2-second timeout is reasonable; add cancel button if needed

### 6. Rapid Re-submissions
**Scenario**: User clicks "Search again" multiple times rapidly
**Handling**: Disable buttons during loading state

---

## Future Enhancements (Phase 1+)

### Phase 1: n8n Integration
- Replace mock data with real AI hotel search
- Add confidence scoring visualization
- Implement fuzzy matching for typos
- Add hotel images from Google Places API
- Show more details (amenities, categories)

### Phase 2: Advanced Features
- Save search history
- Compare multiple hotels side-by-side
- Auto-fill from Google Places autocomplete
- Show hotel on embedded map
- Social proof (other hotels analyzed)

---

## Definition of Done

- [ ] All components created and styled with neobrutalism
- [ ] Mock data file created with 3+ test scenarios
- [ ] hotelService.ts created and functional
- [ ] HotelIdentificationFlow orchestrator working
- [ ] All user flows tested manually
- [ ] Responsive design verified (mobile/tablet/desktop)
- [ ] Loading animation is smooth and engaging
- [ ] Integration with LandingPage.tsx complete
- [ ] TypeScript types are complete
- [ ] Console has no errors or warnings
- [ ] Documentation updated (PROGRESS.md, PROJECT_ROADMAP.md)

---

## Estimated Effort

- **Mock Data**: 1 hour
- **hotelService.ts**: 1 hour
- **HotelLoadingAnimation**: 2 hours
- **HotelConfirmationCard**: 3 hours
- **AlternativeHotelsList**: 2 hours
- **HotelIdentificationFlow**: 3 hours
- **LandingPage Integration**: 1 hour
- **Testing & Polish**: 2 hours
- **Documentation**: 1 hour

**Total**: ~16 hours (~2 days of focused work)

---

## Next Sprint

**SP_003: Category Discovery & Evidence**
- Display identified hotel category
- Show 3-5 evidence links
- Implement category mismatch messaging
- Add "How we know" explanations

---

**Sprint Status**: 🚧 In Progress
**Created**: December 18, 2024
**Last Updated**: December 18, 2024
**Dependencies**: SP_001 (Complete)
**Blocks**: SP_003, SP_004, SP_005, SP_006
