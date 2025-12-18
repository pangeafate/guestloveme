# Hotel Identification Components - SP_002

This directory contains the hotel identification flow components for Guestlove.me.

## Components

### HotelLoadingAnimation

**Purpose**: 2-second loading animation during hotel search
**File**: `HotelLoadingAnimation.tsx`

**Props**:
```typescript
interface HotelLoadingAnimationProps {
  hotelName: string;
  city: string;
}
```

**Usage**:
```tsx
import { HotelLoadingAnimation } from '@/components/hotel';

<HotelLoadingAnimation
  hotelName="Grand Palace Hotel"
  city="New York"
/>
```

**Features**:
- Smooth 2-second progress bar animation
- Rotating messages: "Searching..." → "Analyzing..." → "Found!"
- Search icon with yellow accent background
- Neobrutalism card styling (2px borders, 8px shadow)
- Fully responsive (mobile-first)

---

### HotelConfirmationCard

**Purpose**: Display identified hotel details for user confirmation
**File**: `HotelConfirmationCard.tsx`

**Props**:
```typescript
interface HotelConfirmationCardProps {
  hotel: Hotel;
  onConfirm: () => void;
  onRegenerate: () => void;
  isLoading?: boolean;
}
```

**Usage**:
```tsx
import { HotelConfirmationCard } from '@/components/hotel';
import { Hotel } from '@/types/hotel.types';

const hotel: Hotel = {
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
  confidence: 'high',
};

<HotelConfirmationCard
  hotel={hotel}
  onConfirm={() => console.log('Hotel confirmed!')}
  onRegenerate={() => console.log('Search again')}
  isLoading={false}
/>
```

**Features**:
- Icon-based detail display (building, map pin, globe, star, phone)
- Emphasis border (4px) for card prominence
- Confidence badge (high/medium/low) with color coding
- Two action buttons: confirm (primary yellow) and regenerate (secondary white)
- Fade-in entrance animation
- Disabled state during loading
- Clickable website and phone links
- Fully responsive layout (stacks buttons on mobile)

---

## Design Guidelines

Both components follow the **Neobrutalism** design system:

### Visual Style
- **Borders**: 2px solid black (4px for emphasis)
- **Shadows**: 8px offset hard shadow (no blur)
- **Border Radius**: 6px (rounded-base)
- **Colors**: White backgrounds, black text, yellow accents
- **Typography**: Space Grotesk (headings), Inter (body)

### Animations
- **Duration**: 150-300ms for transitions
- **Easing**: ease-out for entrances
- **Motion**: Smooth, deliberate, never jarring

### Accessibility
- Semantic HTML with proper ARIA attributes
- Keyboard navigation support
- Focus-visible states with ring-2
- Min 44x44px touch targets
- WCAG AA contrast compliance

### Responsive Design
- Mobile-first approach
- Touch-friendly interactions
- Stack layouts on small screens
- Scale typography appropriately

---

## Integration Example

Complete flow integration:

```tsx
import { useState } from 'react';
import { HotelLoadingAnimation, HotelConfirmationCard } from '@/components/hotel';
import { Hotel } from '@/types/hotel.types';

export const HotelFlow = () => {
  const [state, setState] = useState<'loading' | 'confirmation'>('loading');
  const [hotel, setHotel] = useState<Hotel | null>(null);

  // Simulate hotel search
  React.useEffect(() => {
    if (state === 'loading') {
      setTimeout(() => {
        setHotel({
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
          confidence: 'high',
        });
        setState('confirmation');
      }, 2000);
    }
  }, [state]);

  if (state === 'loading') {
    return (
      <HotelLoadingAnimation
        hotelName="Grand Palace Hotel"
        city="New York"
      />
    );
  }

  if (state === 'confirmation' && hotel) {
    return (
      <HotelConfirmationCard
        hotel={hotel}
        onConfirm={() => console.log('Hotel confirmed:', hotel)}
        onRegenerate={() => setState('loading')}
      />
    );
  }

  return null;
};
```

---

## Testing Checklist

### Visual Testing
- [ ] Components render correctly on desktop (1440px)
- [ ] Components render correctly on tablet (768px)
- [ ] Components render correctly on mobile (320px)
- [ ] Loading animation completes in ~2 seconds
- [ ] Messages rotate smoothly
- [ ] Buttons have hover effects (translate + shadow removal)
- [ ] Focus states are visible (ring-2)

### Functional Testing
- [ ] Loading animation displays hotel name and city
- [ ] Progress bar animates from 0% to 100%
- [ ] Confirmation card shows all hotel details
- [ ] Website link opens in new tab
- [ ] Phone link triggers tel: protocol
- [ ] Confirm button triggers onConfirm callback
- [ ] Regenerate button triggers onRegenerate callback
- [ ] Buttons are disabled when isLoading=true
- [ ] Confidence badge displays correct color

### Accessibility Testing
- [ ] Keyboard navigation works (Tab, Enter, Space)
- [ ] Screen reader announces hotel details correctly
- [ ] Focus indicators are visible
- [ ] Color contrast meets WCAG AA standards
- [ ] Touch targets are min 44x44px

---

## Dependencies

- **framer-motion**: ^12.0.0 - For smooth animations
- **lucide-react**: ^0.460.0 - For icons
- **React**: For component structure
- **Tailwind CSS**: For styling

---

## File Structure

```
src/components/hotel/
├── HotelLoadingAnimation.tsx      # Loading animation component
├── HotelConfirmationCard.tsx      # Confirmation card component
├── index.ts                       # Export index
└── README.md                      # This file

src/types/
└── hotel.types.ts                 # Hotel type definitions
```

---

## Related Documentation

- [SP_002 Sprint Specification](/00_IMPLEMENTATION/SPRINTS/SP_002_Hotel_Identification_Flow.md)
- [Design Guidelines](/DESIGN_GUIDELINES.md)
- [Project Roadmap](/PROJECT_ROADMAP.md)

---

**Status**: Complete
**Created**: December 18, 2024
**Sprint**: SP_002 - Hotel Identification Flow
