# SP_004: Criteria Management Flow

**Sprint ID**: SP_004
**Sprint Name**: Criteria Management Flow
**Duration**: 1 week
**Priority**: High
**Status**: 🚧 In Progress
**Phase**: Phase 0 - Visual Prototype
**Prerequisites**: SP_003 complete ✅

---

## Executive Summary

Implement the criteria management interface that displays 15-20 category-specific criteria for hotel analysis. After category identification, users need to see the detailed criteria that will be used to evaluate their hotel's online presence. This sprint creates the foundation for criteria-based analysis.

**Core User Flow**: Category confirmed → Criteria loading → 15-20 criteria displayed → PDF export available → Proceed to evaluation

**Key Innovation**: Importance-based organization and visual indicators help users quickly identify which criteria matter most for their hotel category.

---

## Objectives

1. ✅ Display 15-20 category-specific criteria with descriptions
2. ✅ Implement accordion organization by category groups
3. ✅ Add importance level indicators (High/Medium/Low)
4. ✅ Create PDF export functionality
5. ✅ Show criteria grouped logically (Facilities, Services, Technology, etc.)
6. ✅ Handle edge cases (no criteria, loading errors)

---

## User Stories Addressed

### Primary: US-3.1 - See Category-Specific Criteria
**As a** hotel owner
**I want to** see the specific criteria my hotel will be evaluated against
**So that** I understand what factors matter in my competitive category

**Acceptance Criteria**:
- 15-20 criteria displayed clearly
- Each criterion has name and description
- Importance level is visible (High/Medium/Low)
- Criteria are organized logically (not random list)
- Mobile-responsive display

### Secondary: US-3.2 - Understand Importance Levels
**As a** hotel owner
**I want to** quickly see which criteria are most important
**So that** I can prioritize my focus areas

**Acceptance Criteria**:
- Importance levels use clear visual indicators
- Color coding helps quick scanning
- High importance criteria stand out
- Tooltip/legend explains importance meaning

### Tertiary: US-3.3 - Export Criteria for Review
**As a** hotel owner
**I want to** export criteria as PDF
**So that** I can share with my team or review offline

**Acceptance Criteria**:
- Export button prominently displayed
- PDF includes all criteria with descriptions
- PDF is readable and well-formatted
- Export works on mobile devices

---

## Component Specifications

### 1. CriteriaLoadingAnimation.tsx

**Purpose**: Engaging animation during criteria generation (simulated 2 second delay)

**Design**:
```
┌─────────────────────────────────────────────┐
│                                             │
│    📋  Generating category criteria...     │
│                                             │
│       [===Animated Progress Bar===]         │
│                                             │
│       Analyzing competitive factors         │
│                                             │
└─────────────────────────────────────────────┘
```

**Props**:
```typescript
interface CriteriaLoadingAnimationProps {
  categoryName: string;
  categoryId: string;
}
```

**Animation States** (rotate every 0.7 seconds):
1. "Generating category criteria..." (0-0.7s)
2. "Analyzing competitive factors..." (0.7-1.4s)
3. "Preparing evaluation framework..." (1.4-2s)
4. Fade to results

**Implementation Notes**:
- Reuse CategoryLoadingAnimation pattern from SP_003
- Progress bar fills linearly over 2 seconds
- Neobrutalism styling: 4px border, 8px shadow
- Replace search icon with clipboard/list icon

**File Location**: `src/components/criteria/CriteriaLoadingAnimation.tsx`

---

### 2. ImportanceLevelBadge.tsx

**Purpose**: Visual indicator showing criterion importance (High/Medium/Low)

**Design**:
```
High:    [🔴 HIGH]        (red badge, bold)
Medium:  [🟡 MEDIUM]      (yellow badge, normal)
Low:     [🟢 LOW]         (green badge, normal)
```

**Props**:
```typescript
interface ImportanceLevelBadgeProps {
  importance: 'high' | 'medium' | 'low';
  importanceScore?: number; // 1-10 scale (optional, for Phase 1)
  size?: 'small' | 'medium' | 'large';
  showLabel?: boolean; // Show text or just color indicator
}
```

**Visual Specifications**:
- **High**: `bg-red-500 text-white border-2 border-red-700`
- **Medium**: `bg-yellow-400 text-black border-2 border-yellow-600`
- **Low**: `bg-green-500 text-white border-2 border-green-700`
- Rounded badge with 2px border
- Bold text for "HIGH"
- Optional icon: 🔴🟡🟢 or signal strength bars

**Size Variants**:
- Small: `px-2 py-0.5 text-xs`
- Medium: `px-3 py-1 text-sm` (default)
- Large: `px-4 py-1.5 text-base`

**Accessibility**:
- `aria-label="High importance"` for screen readers
- Color + text (not color alone)

**File Location**: `src/components/criteria/ImportanceLevelBadge.tsx`

---

### 3. CriterionCard.tsx

**Purpose**: Display individual criterion with name, description, and importance

**Design**:
```
┌───────────────────────────────────────────────────────────┐
│  📍 Large Conference Rooms          [🔴 HIGH]             │
│                                                           │
│  Availability of multiple conference spaces (5-10 rooms)  │
│  with varying capacities (20-500 attendees), equipped    │
│  with modern AV technology and flexible layouts.          │
│                                                           │
│  Category: Facilities                                     │
└───────────────────────────────────────────────────────────┘
```

**Props**:
```typescript
interface CriterionCardProps {
  criterion: {
    id: string;
    name: string;
    description: string;
    importance: 'high' | 'medium' | 'low';
    importanceScore: number; // 1-10
    category: string; // 'facilities', 'services', 'technology', etc.
    icon?: string; // Optional emoji icon
  };
  onClick?: () => void; // For Phase 1: Click to edit
  showCategory?: boolean; // Show category label
}
```

**Visual Elements**:
- Icon (emoji) at start of title
- Criterion name in bold (text-lg)
- ImportanceLevelBadge in top-right corner
- Description in gray text (text-base)
- Category label at bottom (text-sm, muted)
- Neobrutalism card: 3px border, 4px shadow
- Hover effect: slight lift (Phase 1: will be clickable for edit)

**Category Icons** (examples):
- Facilities: 🏢
- Services: 🛎️
- Technology: 💻
- Location: 📍
- Accommodations: 🛏️
- Amenities: ✨

**File Location**: `src/components/criteria/CriterionCard.tsx`

---

### 4. CriteriaAccordion.tsx

**Purpose**: Organize criteria into collapsible sections by category group

**Design**:
```
┌─────────────────────────────────────────────────────────┐
│  ▼ Facilities (5 criteria) ───────────────────── [5/5]  │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │ 📍 Large Conference Rooms      [🔴 HIGH]       │   │
│  │ Description...                                   │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │ 🅿️ Parking Facilities         [🟡 MEDIUM]     │   │
│  │ Description...                                   │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│  ► Services (3 criteria) ────────────────────── [3/3]   │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│  ► Technology (4 criteria) ──────────────────── [4/4]   │
└─────────────────────────────────────────────────────────┘
```

**Props**:
```typescript
interface CriteriaAccordionProps {
  criteria: Criterion[];
  defaultExpanded?: string[]; // Category IDs to expand by default
  onCriterionClick?: (criterion: Criterion) => void; // Phase 1: Edit
}
```

**Accordion Features**:
- Group criteria by `category` field
- Show count of criteria in each category
- Expand/collapse animation (smooth height transition)
- First category expanded by default
- Keyboard navigation support (arrow keys, Enter, Space)
- Visual indicator: ▼ (expanded) vs ► (collapsed)

**Category Order** (by importance):
1. Facilities
2. Services
3. Technology
4. Location
5. Accommodations
6. Amenities

**Implementation Pattern**:
- Use Radix UI Accordion (already in donor codebase)
- Or custom accordion with Framer Motion
- Each accordion item contains multiple CriterionCards
- Gap between cards: 12px

**File Location**: `src/components/criteria/CriteriaAccordion.tsx`

---

### 5. PDFExportButton.tsx

**Purpose**: Trigger PDF export of criteria list

**Design**:
```
┌─────────────────────────────────────┐
│  📄 Export Criteria (PDF)           │
└─────────────────────────────────────┘
```

**Props**:
```typescript
interface PDFExportButtonProps {
  criteria: Criterion[];
  hotel: Hotel;
  category: Category;
  onExportStart?: () => void;
  onExportComplete?: (blob: Blob) => void;
  onExportError?: (error: Error) => void;
}
```

**Phase 0 Implementation** (Placeholder):
- Button styled with neobrutalism (yellow bg, 4px border)
- On click: Show alert "PDF export will be available in Phase 1"
- Or: Generate simple client-side PDF with basic criteria list

**Phase 1 Implementation** (Real PDF):
- Use `jsPDF` or `react-pdf` library
- Include: Hotel name, category, all criteria with descriptions
- Format: Professional layout with branding
- Download filename: `{hotel-name}-criteria-{date}.pdf`

**Button States**:
- Default: "Export Criteria (PDF)"
- Loading: "Generating PDF..." (with spinner)
- Success: Brief "Downloaded!" message
- Error: "Export failed - Try again"

**File Location**: `src/components/criteria/PDFExportButton.tsx`

---

### 6. CriteriaManagementFlow.tsx

**Purpose**: Main orchestrator component managing criteria display flow

**State Machine**:
```
idle → loading → criteria_displayed → exported

States:
- idle: Initial state (shouldn't be visible)
- loading: CriteriaLoadingAnimation (2 seconds)
- criteria_displayed: Shows accordion + export button
- exported: Brief confirmation (optional)
```

**Props**:
```typescript
interface CriteriaManagementFlowProps {
  hotel: Hotel; // From SP_002
  category: Category; // From SP_003
  onProceedToEvaluation: (criteria: Criterion[]) => void;
  initialCriteria?: Criterion[]; // Optional - for testing
}
```

**Component Structure**:
```typescript
export const CriteriaManagementFlow = ({
  hotel,
  category,
  onProceedToEvaluation,
  initialCriteria
}) => {
  const [flowState, setFlowState] = useState<CriteriaFlowState>(
    initialCriteria ? 'criteria_displayed' : 'loading'
  )
  const [criteria, setCriteria] = useState<Criterion[]>(
    initialCriteria || []
  )

  // Auto-start criteria generation on mount
  useEffect(() => {
    if (!initialCriteria && flowState === 'loading') {
      generateCriteria()
    }
  }, [])

  const generateCriteria = async () => {
    // Fetch from criteriaService (mock data)
    const result = await getCriteriaForCategory(
      category.id,
      hotel.id
    )
    setCriteria(result.criteria)
    setFlowState('criteria_displayed')
  }

  const handleProceedToEvaluation = () => {
    onProceedToEvaluation(criteria)
  }

  // Render based on state
  switch (flowState) {
    case 'loading':
      return (
        <CriteriaLoadingAnimation
          categoryName={category.name}
          categoryId={category.id}
        />
      )

    case 'criteria_displayed':
      return (
        <div className="min-h-screen bg-white px-4 py-12">
          <div className="max-w-5xl mx-auto space-y-8">
            {/* Header */}
            <div className="text-center space-y-4">
              <h1 className="text-3xl md:text-4xl font-heading font-bold">
                Evaluation Criteria
              </h1>
              <p className="text-lg text-gray-700 max-w-2xl mx-auto">
                Here are the {criteria.length} criteria we'll use to
                evaluate how <strong>{hotel.fullName}</strong> appears
                online in the <strong>{category.name}</strong> category.
              </p>
            </div>

            {/* Criteria Summary */}
            <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
              <div className="text-center p-4 border-3 border-black rounded-base">
                <div className="text-2xl font-bold text-red-600">
                  {criteria.filter(c => c.importance === 'high').length}
                </div>
                <div className="text-sm text-gray-600">High Priority</div>
              </div>
              <div className="text-center p-4 border-3 border-black rounded-base">
                <div className="text-2xl font-bold text-yellow-600">
                  {criteria.filter(c => c.importance === 'medium').length}
                </div>
                <div className="text-sm text-gray-600">Medium Priority</div>
              </div>
              <div className="text-center p-4 border-3 border-black rounded-base">
                <div className="text-2xl font-bold text-green-600">
                  {criteria.filter(c => c.importance === 'low').length}
                </div>
                <div className="text-sm text-gray-600">Low Priority</div>
              </div>
            </div>

            {/* Criteria Accordion */}
            <CriteriaAccordion criteria={criteria} />

            {/* Action Buttons */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between max-w-3xl mx-auto">
              <PDFExportButton
                criteria={criteria}
                hotel={hotel}
                category={category}
              />

              <Button
                variant="primary"
                size="large"
                onClick={handleProceedToEvaluation}
              >
                Proceed to Criteria Evaluation
              </Button>
            </div>
          </div>
        </div>
      )

    default:
      return null
  }
}
```

**File Location**: `src/components/criteria/CriteriaManagementFlow.tsx`

---

## Service Layer

### criteriaService.ts

**Purpose**: Fetch category-specific criteria from mock JSON

**File Location**: `src/services/criteriaService.ts`

**Functions**:

```typescript
/**
 * Gets criteria for a specific hotel category
 * In Phase 0: Returns mock data with 2 second delay
 * In Phase 1: Calls n8n webhook
 */
export async function getCriteriaForCategory(
  categoryId: string,
  hotelId?: string
): Promise<CriteriaResult> {
  // Simulate API delay (2 seconds)
  await new Promise(resolve => setTimeout(resolve, 2000))

  // Load mock data
  const mockData = await import('@/data/mock/criteriaByCategory.json')

  // Find criteria for this category
  const result = mockData.categories.find(
    cat => cat.categoryId === categoryId
  ) || mockData.default

  return {
    success: true,
    criteria: result.criteria,
    metadata: {
      categoryId: categoryId,
      categoryName: result.categoryName,
      totalCriteria: result.criteria.length,
      importanceDistribution: {
        high: result.criteria.filter(c => c.importance === 'high').length,
        medium: result.criteria.filter(c => c.importance === 'medium').length,
        low: result.criteria.filter(c => c.importance === 'low').length,
      },
      categoryBreakdown: calculateCategoryBreakdown(result.criteria),
      generatedAt: new Date().toISOString(),
    }
  }
}

/**
 * Helper: Calculate how many criteria in each category group
 */
function calculateCategoryBreakdown(criteria: Criterion[]): Record<string, number> {
  return criteria.reduce((acc, criterion) => {
    acc[criterion.category] = (acc[criterion.category] || 0) + 1
    return acc
  }, {} as Record<string, number>)
}
```

**Error Handling**:
```typescript
try {
  const result = await getCriteriaForCategory(categoryId)
  return result
} catch (error) {
  console.error('Criteria generation failed:', error)
  return {
    success: false,
    error: 'Unable to generate criteria. Please try again.',
    criteria: []
  }
}
```

---

## Mock Data Structure

### File: src/data/mock/criteriaByCategory.json

**Structure**:
```json
{
  "categories": [
    {
      "categoryId": "conference-hotel",
      "categoryName": "Conference Hotel",
      "criteria": [
        {
          "id": "conf-001",
          "name": "Large Conference Rooms",
          "description": "Availability of multiple conference spaces (5-10 rooms) with varying capacities (20-500 attendees), equipped with modern AV technology and flexible layouts.",
          "importance": "high",
          "importanceScore": 9,
          "category": "facilities",
          "icon": "📍",
          "reasoning": "Essential for conference hotels - guests expect multiple room options"
        },
        {
          "id": "conf-002",
          "name": "High-Speed WiFi",
          "description": "Enterprise-grade wireless internet throughout the property, capable of supporting 100+ simultaneous connections without degradation.",
          "importance": "high",
          "importanceScore": 10,
          "category": "technology",
          "icon": "💻",
          "reasoning": "Critical for business events - slow WiFi is a deal-breaker"
        },
        {
          "id": "conf-003",
          "name": "On-Site Catering Services",
          "description": "Full-service catering for breakfast, lunch, coffee breaks, and evening receptions with menu flexibility for dietary restrictions.",
          "importance": "high",
          "importanceScore": 8,
          "category": "services",
          "icon": "🍽️",
          "reasoning": "Planners prefer venues with comprehensive catering to reduce vendor coordination"
        },
        {
          "id": "conf-004",
          "name": "Dedicated Event Planning Team",
          "description": "Professional event coordinators available to assist with planning, setup, and day-of execution.",
          "importance": "medium",
          "importanceScore": 7,
          "category": "services",
          "icon": "👔",
          "reasoning": "Valuable but can be substituted with client's own planners"
        },
        {
          "id": "conf-005",
          "name": "AV Equipment Rental",
          "description": "In-house audio-visual equipment including projectors, screens, microphones, sound systems, and technical support staff.",
          "importance": "high",
          "importanceScore": 9,
          "category": "technology",
          "icon": "🎥",
          "reasoning": "Essential for professional presentations and conferences"
        },
        {
          "id": "conf-006",
          "name": "Ample Parking",
          "description": "On-site or adjacent parking for 100+ vehicles, including accessible spaces and potential for valet service.",
          "importance": "medium",
          "importanceScore": 6,
          "category": "facilities",
          "icon": "🅿️",
          "reasoning": "Important but not critical - attendees may use rideshare/public transit"
        },
        {
          "id": "conf-007",
          "name": "Breakout Rooms",
          "description": "Smaller meeting spaces (3-5 rooms) for workshops, training sessions, or private discussions during conferences.",
          "importance": "medium",
          "importanceScore": 7,
          "category": "facilities",
          "icon": "🚪",
          "reasoning": "Useful for multi-track conferences but not always required"
        },
        {
          "id": "conf-008",
          "name": "Guest Room Block Availability",
          "description": "Capacity to accommodate 50-200 overnight guests with competitive group rates.",
          "importance": "medium",
          "importanceScore": 7,
          "category": "accommodations",
          "icon": "🛏️",
          "reasoning": "Important for multi-day events but not all conferences need lodging"
        },
        {
          "id": "conf-009",
          "name": "Business Center Services",
          "description": "Printing, copying, scanning, and administrative support available 24/7.",
          "importance": "low",
          "importanceScore": 4,
          "category": "services",
          "icon": "🖨️",
          "reasoning": "Nice to have but most attendees bring their own devices"
        },
        {
          "id": "conf-010",
          "name": "Exhibit Hall Space",
          "description": "Large open area suitable for vendor booths, product displays, or trade show setups.",
          "importance": "medium",
          "importanceScore": 6,
          "category": "facilities",
          "icon": "🏢",
          "reasoning": "Required for trade shows but not all conferences"
        },
        {
          "id": "conf-011",
          "name": "Loading Dock Access",
          "description": "Freight elevator and loading area for easy setup and teardown of large events.",
          "importance": "low",
          "importanceScore": 5,
          "category": "facilities",
          "icon": "🚛",
          "reasoning": "Only needed for large exhibits or trade shows"
        },
        {
          "id": "conf-012",
          "name": "Hybrid Event Capabilities",
          "description": "Professional livestreaming setup with cameras, encoding equipment, and stable internet for virtual attendees.",
          "importance": "medium",
          "importanceScore": 7,
          "category": "technology",
          "icon": "📡",
          "reasoning": "Growing importance post-pandemic but not universal yet"
        },
        {
          "id": "conf-013",
          "name": "Mobile App/Event Tech Support",
          "description": "Support for event apps, digital signage, and attendee engagement technology.",
          "importance": "low",
          "importanceScore": 4,
          "category": "technology",
          "icon": "📱",
          "reasoning": "Nice enhancement but not expected by default"
        },
        {
          "id": "conf-014",
          "name": "Transportation Services",
          "description": "Airport shuttle, local transportation coordination, or partnership with ride services.",
          "importance": "low",
          "importanceScore": 5,
          "category": "location",
          "icon": "🚐",
          "reasoning": "Convenient but attendees typically arrange their own transport"
        },
        {
          "id": "conf-015",
          "name": "Fitness Center Access",
          "description": "On-site gym or fitness facilities available to conference attendees and overnight guests.",
          "importance": "low",
          "importanceScore": 3,
          "category": "amenities",
          "icon": "🏋️",
          "reasoning": "Standard hotel amenity but not event-specific"
        }
      ]
    }
  ],
  "default": {
    "categoryId": "full-service-hotel",
    "categoryName": "Full-Service Hotel",
    "criteria": [
      {
        "id": "gen-001",
        "name": "Clean, Comfortable Rooms",
        "description": "Well-maintained guest rooms with quality bedding, climate control, and basic amenities.",
        "importance": "high",
        "importanceScore": 10,
        "category": "accommodations",
        "icon": "🛏️",
        "reasoning": "Fundamental expectation for any hotel"
      },
      {
        "id": "gen-002",
        "name": "Reliable WiFi",
        "description": "Working wireless internet throughout the property.",
        "importance": "high",
        "importanceScore": 9,
        "category": "technology",
        "icon": "💻",
        "reasoning": "Standard expectation in modern hotels"
      },
      {
        "id": "gen-003",
        "name": "On-Site Dining Options",
        "description": "Restaurant or breakfast service available to guests.",
        "importance": "medium",
        "importanceScore": 7,
        "category": "services",
        "icon": "🍽️",
        "reasoning": "Convenient but guests can dine elsewhere"
      },
      {
        "id": "gen-004",
        "name": "Front Desk Service",
        "description": "24/7 or extended hours reception desk for check-in, questions, and assistance.",
        "importance": "high",
        "importanceScore": 8,
        "category": "services",
        "icon": "🛎️",
        "reasoning": "Essential for guest service and problem resolution"
      },
      {
        "id": "gen-005",
        "name": "Parking Availability",
        "description": "On-site or nearby parking options for guests.",
        "importance": "medium",
        "importanceScore": 6,
        "category": "facilities",
        "icon": "🅿️",
        "reasoning": "Important in some locations, less so in urban areas"
      }
    ]
  }
}
```

**Category IDs to create**:
- conference-hotel (15 criteria) - SHOWN ABOVE
- boutique-hotel (12-15 criteria)
- resort-hotel (15-18 criteria)
- business-hotel (12-15 criteria)
- budget-hotel (10-12 criteria)
- full-service-hotel (default, 10 criteria)

---

## TypeScript Types

### File: src/types/criteria.types.ts

```typescript
/**
 * Criteria Types for SP_004
 * Defines all criteria-related interfaces
 */

export interface Criterion {
  id: string; // e.g., "conf-001"
  name: string; // e.g., "Large Conference Rooms"
  description: string; // Detailed explanation
  importance: 'high' | 'medium' | 'low';
  importanceScore: number; // 1-10 scale
  category: string; // 'facilities', 'services', 'technology', etc.
  icon?: string; // Optional emoji icon
  reasoning?: string; // Why this criterion matters (for Phase 1 tooltips)
}

export interface CriteriaResult {
  success: boolean;
  criteria: Criterion[];
  metadata?: {
    categoryId: string;
    categoryName: string;
    totalCriteria: number;
    importanceDistribution: {
      high: number;
      medium: number;
      low: number;
    };
    categoryBreakdown: Record<string, number>; // { facilities: 5, services: 3, ... }
    generatedAt: string; // ISO date
  };
  error?: string;
}

export type CriteriaFlowState =
  | 'idle'
  | 'loading'
  | 'criteria_displayed'
  | 'exported'
  | 'error';

export interface CriteriaRequest {
  categoryId: string;
  hotelId?: string;
  includeReasoning?: boolean; // Phase 1: Include AI reasoning
}

/**
 * PDF Export Types
 */
export interface PDFExportOptions {
  includeDescriptions: boolean;
  includeImportance: boolean;
  includeIcons: boolean;
  fileName?: string;
}

export interface PDFExportResult {
  success: boolean;
  blob?: Blob;
  fileName?: string;
  error?: string;
}
```

---

## Integration with Existing Code

### LandingPage.tsx Integration

**Current Flow**:
```
HeroSection → AnimatedInputs → HotelIdentificationFlow → CategoryDiscoveryFlow → Category Confirmed
```

**Updated Flow**:
```
HeroSection → AnimatedInputs → HotelIdentificationFlow → CategoryDiscoveryFlow → Category Confirmed
                                                                                        ↓
                                                                          CriteriaManagementFlow → Criteria Reviewed
                                                                                                          ↓
                                                                                            [SP_006: Evaluation Matrix]
```

**Implementation**:
```typescript
export const LandingPage = () => {
  const [showHotelFlow, setShowHotelFlow] = useState(false)
  const [showCategoryFlow, setShowCategoryFlow] = useState(false)
  const [showCriteriaFlow, setShowCriteriaFlow] = useState(false) // NEW

  const [confirmedHotel, setConfirmedHotel] = useState<Hotel | null>(null)
  const [confirmedCategory, setConfirmedCategory] = useState<Category | null>(null)
  const [confirmedCriteria, setConfirmedCriteria] = useState<Criterion[] | null>(null) // NEW

  const handleCategoryConfirmed = (category: Category) => {
    setConfirmedCategory(category)
    setShowCategoryFlow(false)
    setShowCriteriaFlow(true) // NEW: Start criteria flow

    console.log('✅ Category Confirmed:', category.name)
  }

  const handleCriteriaReviewed = (criteria: Criterion[]) => {
    setConfirmedCriteria(criteria)
    setShowCriteriaFlow(false)

    console.log('✅ Criteria Reviewed:', criteria.length, 'criteria')

    // TODO: Navigate to evaluation matrix (SP_006)
    alert(
      `Criteria reviewed: ${criteria.length} criteria\n\n` +
      `Next: Evaluation Matrix (SP_006)\n\n` +
      `This will evaluate your hotel against each criterion.`
    )
  }

  // Show criteria flow after category confirmation
  if (showCriteriaFlow && confirmedHotel && confirmedCategory) {
    return (
      <CriteriaManagementFlow
        hotel={confirmedHotel}
        category={confirmedCategory}
        onProceedToEvaluation={handleCriteriaReviewed}
      />
    )
  }

  // ... rest of flow conditions
}
```

---

## Visual Design Guidelines

### Neobrutalism Style Application

**Colors**:
- High importance badge: `bg-red-500 border-red-700`
- Medium importance badge: `bg-yellow-400 border-yellow-600`
- Low importance badge: `bg-green-500 border-green-700`
- Criterion cards: `bg-white border-3 border-black shadow-[4px_4px_0px_rgba(0,0,0,1)]`
- Accordion headers: `bg-gray-50 border-3 border-black`
- Export button: `bg-accent-yellow border-4 border-black shadow-[8px_8px_0px_rgba(0,0,0,1)]`

**Typography**:
- Criterion name: `text-lg md:text-xl font-bold`
- Description: `text-base text-gray-700`
- Category label: `text-sm text-gray-600`
- Importance badge: `text-xs md:text-sm font-bold uppercase`

**Spacing**:
- Section gaps: `space-y-8`
- Card padding: `p-4 md:p-6`
- Accordion item gap: `gap-3`
- Grid columns: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`

**Animations**:
- Accordion expand: Height transition over 0.3s
- Card hover: Shadow increase, slight lift
- Badge pulse: Subtle animation for high importance

---

## Testing Strategy (Phase 0)

### Visual Verification Checklist

**Desktop (1920px)**:
- [ ] 15-20 criteria displayed clearly
- [ ] Accordion expand/collapse works smoothly
- [ ] Importance badges color-coded correctly
- [ ] PDF export button visible and clickable
- [ ] Summary cards show correct counts
- [ ] All criteria readable without scrolling horizontally

**Tablet (768px)**:
- [ ] Accordion still functional
- [ ] Cards adjust to 2-column grid if applicable
- [ ] Badges remain readable
- [ ] Export button accessible

**Mobile (375px)**:
- [ ] Single column layout
- [ ] Accordion headers tap-friendly
- [ ] Description text wraps properly
- [ ] Importance badges don't overflow
- [ ] Export button full-width and tappable

**User Flow Testing**:
- [ ] Loading animation plays for 2 seconds
- [ ] Criteria display after loading
- [ ] First accordion section expanded by default
- [ ] All sections expand/collapse independently
- [ ] PDF export button shows alert (Phase 0)
- [ ] Proceed button triggers callback
- [ ] Console logs show criteria data

---

## File Structure

```
src/
├── components/
│   └── criteria/
│       ├── CriteriaLoadingAnimation.tsx       (New)
│       ├── ImportanceLevelBadge.tsx           (New)
│       ├── CriterionCard.tsx                  (New)
│       ├── CriteriaAccordion.tsx              (New)
│       ├── PDFExportButton.tsx                (New)
│       ├── CriteriaManagementFlow.tsx         (New - Orchestrator)
│       └── index.ts                            (New - Barrel export)
├── services/
│   └── criteriaService.ts                     (New)
├── types/
│   └── criteria.types.ts                      (New)
└── data/
    └── mock/
        └── criteriaByCategory.json            (New)
```

**Total New Files**: 9
- 6 Components
- 1 Service
- 1 Type definition
- 1 Mock data file

---

## Phase 1 Migration Notes

### Data Source Swap

**Phase 0** (Current):
```typescript
// criteriaService.ts
const mockData = await import('@/data/mock/criteriaByCategory.json')
return mockData.categories.find(cat => cat.categoryId === categoryId)
```

**Phase 1** (n8n Integration):
```typescript
// criteriaService.ts
const response = await fetch(process.env.VITE_N8N_CRITERIA_WEBHOOK, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ categoryId, hotelId })
})
return await response.json()
```

**PDF Export Enhancement**:
- Phase 0: Alert or simple client-side PDF
- Phase 1: Server-generated professional PDF with branding
- Use `react-pdf` or `jsPDF` library

---

## Success Criteria

### Definition of Done

- [ ] All 6 components created and styled
- [ ] criteriaService.ts fetches mock data correctly
- [ ] Mock data JSON file with conference-hotel criteria (15 items)
- [ ] Criteria types defined in TypeScript
- [ ] Integration with LandingPage complete
- [ ] Loading animation plays for 2 seconds
- [ ] Accordion expand/collapse functional
- [ ] Importance badges display correctly
- [ ] PDF export button present (Phase 0: alert)
- [ ] Proceed button triggers callback
- [ ] Mobile responsive (375px - 1920px)
- [ ] No console errors during flow
- [ ] Documentation updated

---

## Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| Too many criteria overwhelming | High | Group in accordion, show summary counts |
| Importance levels unclear | Medium | Clear visual badges + legend/tooltip |
| PDF export complex | Low | Phase 0: Simple alert, Phase 1: Real implementation |
| Accordion performance on mobile | Medium | Optimize animations, use transform instead of height |
| Long descriptions hard to read | Medium | Limit to 2-3 sentences, truncate if needed |

---

## Future Enhancements (Post-Phase 0)

### Phase 1 Additions:
- Real-time criteria generation via n8n + GPT-4
- Criterion edit functionality (click to modify)
- Drag-and-drop reordering
- Custom criterion addition via chat (SP_005)
- Professional PDF export with branding

### Phase 2 Additions:
- Criteria templates library
- Share criteria with team members
- Comparison with competitor criteria
- Historical criteria changes tracking

---

## Dependencies

**Required from SP_002**:
- ✅ Hotel type definition
- ✅ Hotel data structure

**Required from SP_003**:
- ✅ Category type definition
- ✅ Category data

**Required for SP_006**:
- ✅ Criterion type definition (created in this sprint)
- ✅ Criteria array passed to EvaluationMatrix

---

**Document Status**: Sprint plan complete, ready for implementation
**Next Step**: Begin implementation with parallel agent execution
**Created**: December 18, 2024
**Last Updated**: December 18, 2024
