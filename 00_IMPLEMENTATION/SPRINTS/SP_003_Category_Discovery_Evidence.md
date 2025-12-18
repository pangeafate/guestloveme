# SP_003: Category Discovery & Evidence Flow

**Sprint ID**: SP_003
**Sprint Name**: Category Discovery & Evidence Flow
**Duration**: 1 week
**Priority**: Critical
**Status**: 🚧 In Progress
**Phase**: Phase 0 - Visual Prototype
**Prerequisites**: SP_002 complete ✅

---

## Executive Summary

Implement the category identification flow that reveals the hotel's online positioning. After a user confirms their hotel, the system performs an "AI analysis" (simulated with mock data in Phase 0) to identify the hotel's category and provides evidence links supporting this categorization.

**Core User Flow**: Hotel confirmed → Category analysis loading → Category revealed with evidence → User proceeds to criteria

**Key Innovation**: Evidence-based categorization builds trust and helps users understand how AI determined their category.

---

## Objectives

1. ✅ Display AI-identified hotel category after hotel confirmation
2. ✅ Show 3-5 evidence links with excerpts proving categorization
3. ✅ Implement engaging loading animation during analysis (2-3 seconds)
4. ✅ Add empathetic category mismatch messaging
5. ✅ Create mock data structure matching Phase 1 n8n webhook format
6. ✅ Handle edge cases (low confidence, missing evidence)

---

## User Stories Addressed

### Primary: US-2.1 - See Identified Hotel Category
**As a** hotel owner
**I want to** see what category/positioning the AI identified for my hotel
**So that** I understand how my hotel is perceived online

**Acceptance Criteria**:
- Category name displayed prominently
- Confidence score shown visually
- Brief description explains what this category means
- Mobile-responsive display

### Secondary: US-2.2 - View Evidence Supporting Categorization
**As a** hotel owner
**I want to** see specific evidence that led to the categorization
**So that** I can trust the AI's conclusion and understand the reasoning

**Acceptance Criteria**:
- 3-5 evidence links displayed with source names
- Each link shows a relevant excerpt (1-2 sentences)
- Evidence is clickable (opens in new tab)
- Sources are recognizable (TripAdvisor, Google, hotel website)

### Tertiary: US-2.3 - Understand Category Mismatch
**As a** hotel owner who disagrees with the category
**I want to** see empathetic messaging explaining potential reasons
**So that** I understand the analysis reflects online presence, not reality

**Acceptance Criteria**:
- Disclaimer visible if confidence < 90%
- Empathetic tone: "This reflects your current online presence"
- Suggest improvements rather than blame
- Option to continue anyway

---

## Component Specifications

### 1. CategoryLoadingAnimation.tsx

**Purpose**: Engaging animation during category analysis (simulated 2-3 second delay)

**Design**:
```
┌─────────────────────────────────────────────┐
│                                             │
│       🔍  Analyzing hotel category...       │
│                                             │
│       [===Animated Progress Bar===]         │
│                                             │
│       Searching online presence             │
│                                             │
└─────────────────────────────────────────────┘
```

**Props**:
```typescript
interface CategoryLoadingAnimationProps {
  hotelName: string;
  hotelWebsite?: string;
}
```

**Animation States** (rotate every 0.8 seconds):
1. "Analyzing hotel category..." (0-0.8s)
2. "Searching online presence..." (0.8-1.6s)
3. "Reviewing guest feedback..." (1.6-2.4s)
4. "Identifying positioning..." (2.4-3s)
5. Fade to results

**Implementation Notes**:
- Reuse `HotelLoadingAnimation` pattern from SP_002
- Progress bar fills linearly over 3 seconds
- Smooth transitions between message states
- Neobrutalism styling: bold border, shadow, yellow progress bar

**File Location**: `src/components/category/CategoryLoadingAnimation.tsx`

---

### 2. CategoryDisplayCard.tsx

**Purpose**: Display identified category with confidence score and description

**Design**:
```
┌───────────────────────────────────────────────────────────┐
│  Your Hotel Category                                      │
│                                                           │
│  ┌─────────────────────────────────────────────────────┐ │
│  │  🏨  Conference Hotel                               │ │
│  │                                                      │ │
│  │  Hotels specializing in business events,            │ │
│  │  meetings, and corporate gatherings                 │ │
│  │                                                      │ │
│  │  📊 Confidence: ████████░░ 92%                      │ │
│  │                                                      │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                           │
│  This reflects how your hotel appears online based       │
│  on reviews, website content, and guest feedback.        │
│                                                           │
└───────────────────────────────────────────────────────────┘
```

**Props**:
```typescript
interface CategoryDisplayCardProps {
  category: {
    id: string;
    name: string;
    description: string;
    confidence: number; // 0.0 - 1.0
  };
  onContinue?: () => void;
}
```

**Visual Elements**:
- Large category name (text-3xl)
- Icon based on category type (🏨 🏖️ 🌆 etc.)
- Description in gray text (text-lg)
- Confidence bar with percentage
  - Green if confidence > 90%
  - Yellow if 75-90%
  - Orange if < 75%
- Neobrutalism card styling (4px border, 8px shadow)

**Confidence Display Logic**:
```typescript
const getConfidenceColor = (confidence: number) => {
  if (confidence >= 0.9) return 'bg-green-500'
  if (confidence >= 0.75) return 'bg-yellow-400'
  return 'bg-orange-500'
}
```

**File Location**: `src/components/category/CategoryDisplayCard.tsx`

---

### 3. EvidenceCardGrid.tsx

**Purpose**: Display 3-5 evidence links supporting the categorization

**Design**:
```
┌─────────────────────────────────────────────────────────────┐
│  Evidence Supporting This Category                          │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  📍 TripAdvisor                                        │ │
│  │                                                         │ │
│  │  "Perfect venue for our annual conference. The 15     │ │
│  │   meeting rooms were well-equipped and professional." │ │
│  │                                                         │ │
│  │  🔗 View Source                     Relevance: 95%    │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  🌐 Hotel Website                                      │ │
│  │                                                         │ │
│  │  "State-of-the-art conference facilities with         │ │
│  │   dedicated event planning team."                     │ │
│  │                                                         │ │
│  │  🔗 View Source                     Relevance: 98%    │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                              │
│  [... 1-3 more evidence cards ...]                          │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

**Props**:
```typescript
interface EvidenceCardGridProps {
  evidence: Evidence[];
}

interface Evidence {
  source: string; // "TripAdvisor", "Google Reviews", "Hotel Website"
  url: string;
  excerpt: string; // 1-2 sentences
  relevance: number; // 0.0 - 1.0
  date?: string; // ISO date string
}
```

**Evidence Card Features**:
- Source name with icon
  - 📍 for review sites (TripAdvisor, Google)
  - 🌐 for hotel website
  - 📰 for articles/press
- Excerpt in quotes (max 2 sentences, ~150 chars)
- "View Source" link (opens in new tab)
- Relevance percentage badge
- Optional date (if recent)
- Hover effect: slight lift and shadow increase

**Grid Layout**:
- Stack vertically on mobile
- 2 columns on tablet (768px+)
- Still vertical on desktop for readability
- Gap between cards: 16px

**File Location**: `src/components/category/EvidenceCardGrid.tsx`

---

### 4. CategoryMismatchMessage.tsx

**Purpose**: Empathetic disclaimer if confidence is low or user might disagree

**Design**:
```
┌─────────────────────────────────────────────────────────┐
│  💡 Important Note                                      │
│                                                         │
│  This category reflects your current online presence,  │
│  not necessarily your intended positioning.            │
│                                                         │
│  If this doesn't match your vision:                    │
│  • The criteria analysis will help identify gaps       │
│  • You can see what to emphasize online                │
│  • Quick wins will suggest improvements                │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

**Props**:
```typescript
interface CategoryMismatchMessageProps {
  confidence: number;
  categoryName: string;
  show?: boolean; // Optional - defaults to showing if confidence < 0.9
}
```

**Display Logic**:
- Always show if confidence < 85%
- Show with less emphasis if 85-90%
- Hide if confidence >= 90% (optional via props)

**Tone Guidelines**:
- Empathetic, not judgmental
- Focus on opportunity, not criticism
- Action-oriented language
- Reassure that analysis is helpful regardless

**Styling**:
- Light yellow background (bg-yellow-50)
- 3px left border in yellow
- 💡 bulb icon
- Smaller text (text-base)
- Rounded corners (rounded-lg)

**File Location**: `src/components/category/CategoryMismatchMessage.tsx`

---

### 5. CategoryDiscoveryFlow.tsx

**Purpose**: Main orchestrator component managing category discovery flow

**State Machine**:
```
idle → loading → category_identified → confirmed

States:
- idle: Initial state (shouldn't be visible in production flow)
- loading: CategoryLoadingAnimation (2-3 seconds)
- category_identified: Shows category, evidence, and disclaimer
- confirmed: User clicked "Continue to Criteria" (fires callback)
```

**Props**:
```typescript
interface CategoryDiscoveryFlowProps {
  hotel: Hotel; // From SP_002
  onCategoryConfirmed: (category: Category) => void;
  initialCategory?: Category; // Optional - for testing
}
```

**Component Structure**:
```typescript
export const CategoryDiscoveryFlow = ({
  hotel,
  onCategoryConfirmed,
  initialCategory
}) => {
  const [flowState, setFlowState] = useState<CategoryFlowState>(
    initialCategory ? 'category_identified' : 'loading'
  )
  const [category, setCategory] = useState<Category | null>(
    initialCategory || null
  )
  const [evidence, setEvidence] = useState<Evidence[]>([])

  // Auto-start analysis on mount
  useEffect(() => {
    if (!initialCategory && flowState === 'loading') {
      analyzeCategory()
    }
  }, [])

  const analyzeCategory = async () => {
    // Fetch from categoryService (mock data)
    const result = await identifyCategory(hotel.id, hotel.name)
    setCategory(result.category)
    setEvidence(result.evidence)
    setFlowState('category_identified')
  }

  const handleContinue = () => {
    if (category) {
      setFlowState('confirmed')
      onCategoryConfirmed(category)
    }
  }

  // Render based on state
  switch (flowState) {
    case 'loading':
      return <CategoryLoadingAnimation hotelName={hotel.name} />

    case 'category_identified':
      return (
        <div className="min-h-screen bg-white px-4 py-12">
          <div className="max-w-4xl mx-auto space-y-8">
            <CategoryDisplayCard category={category} />

            {category.confidence < 0.9 && (
              <CategoryMismatchMessage
                confidence={category.confidence}
                categoryName={category.name}
              />
            )}

            <EvidenceCardGrid evidence={evidence} />

            <Button
              variant="primary"
              size="large"
              fullWidth
              onClick={handleContinue}
            >
              Continue to Criteria Analysis
            </Button>
          </div>
        </div>
      )

    case 'confirmed':
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="text-6xl mb-4">✓</div>
            <h2 className="text-2xl font-bold">Category Confirmed</h2>
            <p className="text-gray-600 mt-2">Preparing criteria...</p>
          </div>
        </div>
      )

    default:
      return null
  }
}
```

**File Location**: `src/components/category/CategoryDiscoveryFlow.tsx`

---

## Service Layer

### categoryService.ts

**Purpose**: Fetch category identification data from mock JSON

**File Location**: `src/services/categoryService.ts`

**Functions**:

```typescript
/**
 * Identifies hotel category based on online presence analysis
 * In Phase 0: Returns mock data with 2-3 second delay
 * In Phase 1: Calls n8n webhook
 */
export async function identifyCategory(
  hotelId: string,
  hotelName: string
): Promise<CategoryIdentificationResult> {
  // Simulate API delay (2-3 seconds)
  await new Promise(resolve =>
    setTimeout(resolve, 2000 + Math.random() * 1000)
  )

  // Load mock data
  const mockData = await import('@/data/mock/categoryIdentification.json')

  // In mock data, we might have multiple scenarios
  // For Phase 0, return first match or default
  const result = mockData.searches?.find(
    search => search.hotelId === hotelId
  ) || mockData.default

  return {
    success: true,
    category: result.identifiedCategory,
    evidence: result.evidence,
    alternativeCategories: result.alternativeCategories || [],
    metadata: result.metadata
  }
}
```

**Error Handling**:
```typescript
try {
  const result = await identifyCategory(hotelId, hotelName)
  return result
} catch (error) {
  console.error('Category identification failed:', error)
  return {
    success: false,
    error: 'Unable to identify category. Please try again.',
    category: null,
    evidence: []
  }
}
```

---

## Mock Data Structure

### File: src/data/mock/categoryIdentification.json

**Structure**:
```json
{
  "searches": [
    {
      "hotelId": "grand-palace-hotel-ny",
      "hotelName": "Grand Palace Hotel",
      "identifiedCategory": {
        "id": "conference-hotel",
        "name": "Conference Hotel",
        "description": "Hotels specializing in business events, meetings, and corporate gatherings with extensive meeting facilities and professional services",
        "confidence": 0.92
      },
      "evidence": [
        {
          "source": "TripAdvisor",
          "url": "https://www.tripadvisor.com/example-review",
          "excerpt": "Perfect venue for our annual conference. The 15 meeting rooms were well-equipped and the event planning team was exceptional.",
          "relevance": 0.95,
          "date": "2024-11-15"
        },
        {
          "source": "Hotel Website",
          "url": "https://www.grandpalacehotel.com/meetings",
          "excerpt": "State-of-the-art conference facilities spanning 50,000 sq ft with dedicated event planning team and AV services.",
          "relevance": 0.98,
          "date": "2024-12-01"
        },
        {
          "source": "Google Reviews",
          "url": "https://www.google.com/maps/example",
          "excerpt": "Hosted our tech conference here. Great facilities, reliable WiFi, and flexible meeting spaces for 20-500 attendees.",
          "relevance": 0.89,
          "date": "2024-10-20"
        },
        {
          "source": "Industry Article",
          "url": "https://www.meetingsnet.com/example",
          "excerpt": "Recognized as one of the top conference hotels in New York, known for seamless event execution and comprehensive business amenities.",
          "relevance": 0.87,
          "date": "2024-09-12"
        }
      ],
      "alternativeCategories": [
        {
          "id": "business-hotel",
          "name": "Business Hotel",
          "confidence": 0.76,
          "reason": "Strong business traveler focus, but conference facilities are the dominant feature"
        },
        {
          "id": "upscale-hotel",
          "name": "Upscale Hotel",
          "confidence": 0.68,
          "reason": "Luxury amenities present, but not the primary positioning online"
        }
      ],
      "metadata": {
        "analysisDate": "2024-12-18T15:00:00Z",
        "sourcesAnalyzed": 47,
        "confidenceThreshold": 0.85,
        "reasoning": "Based on analysis of website content (35%), guest reviews (40%), and third-party descriptions (25%), the hotel's online presence strongly emphasizes conference and meeting facilities."
      }
    }
  ],
  "default": {
    "hotelId": "unknown",
    "hotelName": "Unknown Hotel",
    "identifiedCategory": {
      "id": "full-service-hotel",
      "name": "Full-Service Hotel",
      "description": "Hotels offering comprehensive amenities and services for various guest types",
      "confidence": 0.72
    },
    "evidence": [
      {
        "source": "Hotel Website",
        "url": "#",
        "excerpt": "We provide comprehensive hotel services including dining, fitness center, and business facilities.",
        "relevance": 0.80,
        "date": "2024-12-01"
      },
      {
        "source": "TripAdvisor",
        "url": "#",
        "excerpt": "Good all-around hotel with various amenities. Suitable for business and leisure travelers.",
        "relevance": 0.75,
        "date": "2024-11-20"
      }
    ],
    "alternativeCategories": [],
    "metadata": {
      "analysisDate": "2024-12-18T15:00:00Z",
      "sourcesAnalyzed": 12,
      "confidenceThreshold": 0.85,
      "reasoning": "Limited distinctive features found. Category assignment based on general amenities."
    }
  }
}
```

**Category Types** (for future expansion):
- conference-hotel
- boutique-hotel
- resort-hotel
- business-hotel
- budget-hotel
- luxury-hotel
- airport-hotel
- casino-hotel
- spa-hotel
- full-service-hotel (default/fallback)

---

## TypeScript Types

### File: src/types/category.types.ts

```typescript
/**
 * Category Types for SP_003
 * Defines all category-related interfaces
 */

export interface Category {
  id: string;
  name: string;
  description: string;
  confidence: number; // 0.0 - 1.0
}

export interface Evidence {
  source: string; // "TripAdvisor", "Google Reviews", "Hotel Website", etc.
  url: string;
  excerpt: string; // 1-2 sentences
  relevance: number; // 0.0 - 1.0
  date?: string; // ISO date string
}

export interface AlternativeCategory {
  id: string;
  name: string;
  confidence: number;
  reason: string; // Why this was considered
}

export interface CategoryIdentificationResult {
  success: boolean;
  category: Category;
  evidence: Evidence[];
  alternativeCategories?: AlternativeCategory[];
  metadata?: {
    analysisDate: string;
    sourcesAnalyzed: number;
    confidenceThreshold: number;
    reasoning?: string;
  };
  error?: string;
}

export type CategoryFlowState =
  | 'idle'
  | 'loading'
  | 'category_identified'
  | 'confirmed'
  | 'error';
```

---

## Integration with Existing Code

### LandingPage.tsx Integration

**Current Flow**:
```
HeroSection → AnimatedInputs → HotelIdentificationFlow → Hotel Confirmed
```

**Updated Flow**:
```
HeroSection → AnimatedInputs → HotelIdentificationFlow → Hotel Confirmed
                                                              ↓
                                                    CategoryDiscoveryFlow → Category Confirmed
                                                                                  ↓
                                                                    [SP_004: Criteria Management]
```

**Implementation**:
```typescript
export const LandingPage = () => {
  const [showHotelFlow, setShowHotelFlow] = useState(false)
  const [showCategoryFlow, setShowCategoryFlow] = useState(false)
  const [confirmedHotel, setConfirmedHotel] = useState<Hotel | null>(null)
  const [confirmedCategory, setConfirmedCategory] = useState<Category | null>(null)

  const handleHotelConfirmed = (hotel: Hotel) => {
    setConfirmedHotel(hotel)
    setShowHotelFlow(false)
    setShowCategoryFlow(true) // NEW: Start category flow

    console.log('✅ Hotel Confirmed:', hotel.fullName)
  }

  const handleCategoryConfirmed = (category: Category) => {
    setConfirmedCategory(category)
    setShowCategoryFlow(false)

    console.log('✅ Category Confirmed:', category.name)

    // TODO SP_004: Navigate to criteria management
    alert(
      `Category confirmed: ${category.name}\n\n` +
      `Next: Criteria Management (SP_004)\n\n` +
      `This will show category-specific criteria for analysis.`
    )
  }

  // Show category flow after hotel confirmation
  if (showCategoryFlow && confirmedHotel) {
    return (
      <CategoryDiscoveryFlow
        hotel={confirmedHotel}
        onCategoryConfirmed={handleCategoryConfirmed}
      />
    )
  }

  // Show hotel flow
  if (showHotelFlow && searchQuery) {
    return (
      <HotelIdentificationFlow
        onHotelConfirmed={handleHotelConfirmed}
        initialQuery={searchQuery}
      />
    )
  }

  // Show landing page
  return (
    <main className="min-h-screen bg-white">
      <HeroSection />
      <AnimatedInputs onSubmit={handleFormSubmit} />
      <ThreePillarsDisplay />
    </main>
  )
}
```

---

## Visual Design Guidelines

### Neobrutalism Style Application

**Colors**:
- Category card background: `bg-white`
- Category card border: `border-4 border-black`
- Category card shadow: `shadow-[8px_8px_0px_rgba(0,0,0,1)]`
- Confidence bar (high): `bg-green-500`
- Confidence bar (medium): `bg-accent-yellow`
- Confidence bar (low): `bg-orange-500`
- Evidence cards: `bg-gray-50 border-3 border-black shadow-[4px_4px_0px_rgba(0,0,0,1)]`
- Disclaimer: `bg-yellow-50 border-l-4 border-yellow-400`

**Typography**:
- Category name: `text-3xl md:text-4xl font-heading font-bold`
- Category description: `text-lg text-gray-700`
- Evidence source: `text-base font-bold`
- Evidence excerpt: `text-sm text-gray-600 italic`
- Disclaimer text: `text-base text-gray-700`

**Spacing**:
- Section gaps: `space-y-8`
- Card padding: `p-6 md:p-8`
- Evidence card padding: `p-4`

**Animations**:
- Card fade-in: `opacity-0 → opacity-1` over 0.4s
- Evidence stagger: Each card delays by 0.1s
- Button hover: Slight shadow increase

---

## Testing Strategy (Phase 0)

### Visual Verification Checklist

**Desktop (1920px)**:
- [ ] Category card centered and readable
- [ ] Evidence cards display in clean grid
- [ ] Confidence bar width matches percentage
- [ ] Disclaimer visible if confidence < 90%
- [ ] Smooth transitions between states
- [ ] Button click leads to next flow

**Tablet (768px)**:
- [ ] Category card adjusts width
- [ ] Evidence cards stack appropriately
- [ ] Text remains readable
- [ ] Touch targets are 44px minimum

**Mobile (375px)**:
- [ ] All content visible without horizontal scroll
- [ ] Evidence cards stack vertically
- [ ] Confidence bar scales properly
- [ ] Button remains accessible

**User Flow Testing**:
- [ ] Loading animation plays for 2-3 seconds
- [ ] Category displays correctly after loading
- [ ] Evidence links open in new tab
- [ ] Continue button triggers callback
- [ ] Console logs show category data

### Playwright E2E Tests (After Phase 1)

**Test Scenarios**:
1. High confidence category (> 90%)
2. Medium confidence category (75-90%)
3. Low confidence category (< 75%)
4. Category with 3 evidence links
5. Category with 5 evidence links
6. Mobile responsive layout
7. Evidence link click behavior

**Example Test**:
```typescript
test('Category discovery flow completes successfully', async ({ page }) => {
  // Start from landing page
  await page.goto('/')

  // Fill hotel form
  await page.fill('[name="hotelName"]', 'Grand Palace Hotel')
  await page.fill('[name="city"]', 'New York')
  await page.click('button:has-text("Begin Analysis")')

  // Confirm hotel
  await page.waitForSelector('text=Grand Palace Hotel')
  await page.click('button:has-text("Yes, this is my hotel")')

  // Wait for category loading animation
  await page.waitForSelector('text=Analyzing hotel category')

  // Verify category display
  await page.waitForSelector('text=Conference Hotel', { timeout: 5000 })
  await expect(page.locator('text=Conference Hotel')).toBeVisible()

  // Verify evidence cards
  const evidenceCards = page.locator('[data-testid="evidence-card"]')
  await expect(evidenceCards).toHaveCount(4) // 4 evidence links

  // Click continue
  await page.click('button:has-text("Continue to Criteria")')

  // Verify callback fired (check console or next state)
  await page.waitForSelector('text=Category Confirmed')
})
```

---

## File Structure

```
src/
├── components/
│   └── category/
│       ├── CategoryLoadingAnimation.tsx       (New)
│       ├── CategoryDisplayCard.tsx            (New)
│       ├── EvidenceCardGrid.tsx               (New)
│       ├── CategoryMismatchMessage.tsx        (New)
│       └── CategoryDiscoveryFlow.tsx          (New - Orchestrator)
├── services/
│   └── categoryService.ts                     (New)
├── types/
│   └── category.types.ts                      (New)
└── data/
    └── mock/
        └── categoryIdentification.json        (New)
```

**Total New Files**: 8
- 5 Components
- 1 Service
- 1 Type definition
- 1 Mock data file

---

## Phase 1 Migration Notes

### Data Source Swap

**Phase 0** (Current):
```typescript
// categoryService.ts
const mockData = await import('@/data/mock/categoryIdentification.json')
return mockData.default
```

**Phase 1** (n8n Integration):
```typescript
// categoryService.ts
const response = await fetch(process.env.VITE_N8N_CATEGORY_WEBHOOK, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ hotelId, hotelName, hotelWebsite })
})
return await response.json()
```

**Zero UI Changes Required** - Same interface, different data source.

---

## Success Criteria

### Definition of Done

- [ ] All 5 components created and styled
- [ ] categoryService.ts fetches mock data correctly
- [ ] Mock data JSON file created with 2+ scenarios
- [ ] Category types defined in TypeScript
- [ ] Integration with LandingPage complete
- [ ] Loading animation plays for 2-3 seconds
- [ ] Category displays with confidence score
- [ ] Evidence cards render 3-5 links
- [ ] Disclaimer shows when confidence < 90%
- [ ] Continue button triggers callback
- [ ] Mobile responsive (375px - 1920px)
- [ ] No console errors during flow
- [ ] Documentation updated (PROGRESS.md, FEATURE_LIST.md)

### User Validation

**Key Questions**:
1. Does the category feel accurate based on evidence?
2. Is the confidence score helpful or confusing?
3. Are the evidence excerpts convincing?
4. Is the disclaimer empathetic and reassuring?
5. Does the flow feel too fast/slow?

---

## Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| Evidence excerpts too long | Medium | Limit to 150 characters, truncate with "..." |
| Confidence score confusing | Medium | Add tooltip explaining what it means |
| Category names unfamiliar | High | Include description explaining each category |
| Loading feels too fast | Low | Ensure 2-3 second minimum delay |
| Evidence links broken (Phase 1) | High | Validate URLs, fallback to hotel website |

---

## Future Enhancements (Post-Phase 0)

### Phase 1 Additions:
- Real-time evidence fetching from web
- Perplexity API for evidence excerpts
- Category refinement based on user feedback
- Alternative category selection option

### Phase 2 Additions:
- Historical category tracking (has it changed?)
- Competitive category analysis
- Category benchmark data (average confidence)
- Evidence relevance voting

---

## Dependencies

**Required from SP_002**:
- ✅ Hotel type definition
- ✅ Hotel data passed from HotelIdentificationFlow
- ✅ LandingPage state management pattern

**Required for SP_004**:
- ✅ Category type definition (created in this sprint)
- ✅ Category data passed to CriteriaManagementFlow
- ✅ Confirmed category state

---

## Sprint Retrospective Template

**What Went Well**:
- (To be filled after completion)

**What Could Be Improved**:
- (To be filled after completion)

**Action Items**:
- (To be filled after completion)

**Velocity**:
- Estimated: 1 week
- Actual: TBD

---

**Document Status**: Sprint plan complete, ready for implementation
**Next Step**: Begin implementation with parallel agent execution
**Created**: December 18, 2024
**Last Updated**: December 18, 2024
