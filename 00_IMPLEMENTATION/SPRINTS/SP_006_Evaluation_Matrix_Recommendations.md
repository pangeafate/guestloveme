# SP_006: Evaluation Matrix & Recommendations

**Sprint ID**: SP_006
**Sprint Name**: Evaluation Matrix & Recommendations
**Duration**: 1.5 weeks
**Priority**: Critical
**Status**: 📋 Planned
**Phase**: Phase 0 - Visual Prototype
**Prerequisites**: SP_004 complete ✅

---

## Executive Summary

Implement the evaluation matrix that assesses hotel performance across all criteria with 4-level ratings, displays evidence for each assessment, calculates overall performance summary, and provides actionable recommendations divided into quick wins and long-term improvements.

**Core User Flow**: Criteria reviewed → Evaluation loading → Assessment matrix displayed → Performance summary → Quick wins → Long-term plan

**Key Innovation**: Evidence-based 4-level assessment system (⭐ Great, ✓ OK, ⚠ Needs Improvement, ? No Evidence) provides clarity without overwhelming users, while quick wins vs. long-term separation enables immediate action.

---

## Objectives

1. Display evaluation matrix with 4-level assessments for all criteria
2. Show evidence for each assessment with verifiable links
3. Implement performance summary with score distribution
4. Display quick wins (3-5 high-impact, low-effort improvements)
5. Display long-term plan (3-5 strategic recommendations)
6. Create engaging loading animation during evaluation
7. Handle all assessment levels consistently
8. Ensure mobile-responsive design throughout

---

## User Stories Addressed

### Primary: US-4.1 - See Hotel Performance Assessment
**As a** hotel owner
**I want to** see how my hotel performs on each criterion
**So that** I understand my strengths and weaknesses

**Acceptance Criteria**:
- All 15-20 criteria assessed with clear rating
- Assessment icons immediately recognizable (⭐/✓/⚠/?)
- Overall performance summary visible at top
- Evidence supporting each assessment is accessible
- Mobile-responsive display

### Secondary: US-4.2 - Verify Assessments with Evidence
**As a** hotel owner
**I want to** see the evidence behind each assessment
**So that** I can verify the accuracy and understand the reasoning

**Acceptance Criteria**:
- Click to expand assessment details
- 2-4 evidence sources per assessment
- Evidence includes clickable URLs
- Excerpts show relevant text
- Modal or expandable view for details

### Tertiary: US-4.3 - Identify Actionable Improvements
**As a** hotel owner
**I want to** see prioritized recommendations
**So that** I know what to improve first

**Acceptance Criteria**:
- Quick wins clearly separated from long-term plan
- Each recommendation is specific and actionable
- Impact and effort levels indicated
- Recommendations sorted by priority
- 3-5 items in each category (not overwhelming)

### Quaternary: US-4.4 - Understand Overall Performance
**As a** hotel owner
**I want to** see a high-level performance summary
**So that** I can quickly grasp how well I'm doing overall

**Acceptance Criteria**:
- Overall score prominently displayed
- Distribution chart shows count per rating level
- Percentage breakdown visible
- Visual chart (bar or donut)
- Performance interpretation (Great/Good/Needs Work)

---

## Component Specifications

### 1. EvaluationLoadingAnimation.tsx

**Purpose**: Engaging animation during criteria evaluation (simulated 3-5 second delay)

**Design**:
```
┌─────────────────────────────────────────────┐
│                                             │
│     🔍  Evaluating your online presence... │
│                                             │
│       [===Animated Progress Bar===]         │
│                                             │
│       Analyzing criterion 8 of 15           │
│                                             │
└─────────────────────────────────────────────┘
```

**Props**:
```typescript
interface EvaluationLoadingAnimationProps {
  hotelName: string;
  totalCriteria: number;
  categoryName: string;
}
```

**Animation States** (rotate every 0.8 seconds):
1. "Evaluating your online presence..." (0-0.8s)
2. "Searching for evidence across sources..." (0.8-1.6s)
3. "Analyzing criterion 3 of 15..." (1.6-2.4s)
4. "Analyzing criterion 8 of 15..." (2.4-3.2s)
5. "Analyzing criterion 12 of 15..." (3.2-4.0s)
6. "Synthesizing assessment..." (4.0-4.8s)
7. "Preparing recommendations..." (4.8-5.5s)
8. Fade to results

**Progress Indicator**:
- Show "Analyzing criterion X of Y" with random progression
- Progress bar fills based on elapsed time (not actual criteria)
- Creates perception of thorough analysis

**Implementation Notes**:
- Reuse loading pattern from SP_003 and SP_004
- Progress bar fills over 5 seconds
- Smooth transitions between states
- Neobrutalism styling: bold border, shadow, yellow progress bar
- Phase 1: Actual progress based on n8n webhook status

**File Location**: `src/components/evaluation/EvaluationLoadingAnimation.tsx`

---

### 2. PerformanceSummaryCard.tsx

**Purpose**: High-level overview of evaluation results with score distribution

**Design**:
```
┌───────────────────────────────────────────────────────────────┐
│  Overall Performance: Good                                    │
│                                                               │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │                                                          │ │
│  │        Overall Score: 3.2 / 4.0                          │ │
│  │                                                          │ │
│  │  ⭐ Great (7)         ██████████████████░░░░░░  47%     │ │
│  │  ✓ OK (4)            █████████░░░░░░░░░░░░░░░  27%     │ │
│  │  ⚠ Needs Work (3)    ██████░░░░░░░░░░░░░░░░░░  20%     │ │
│  │  ? No Evidence (1)   ███░░░░░░░░░░░░░░░░░░░░░   6%     │ │
│  │                                                          │ │
│  │  [========================== Donut Chart ==========]     │ │
│  │                                                          │ │
│  └─────────────────────────────────────────────────────────┘ │
│                                                               │
│  Your hotel has a strong foundation with room for quick wins │
│                                                               │
└───────────────────────────────────────────────────────────────┘
```

**Props**:
```typescript
interface PerformanceSummaryCardProps {
  assessments: Assessment[];
  hotelName: string;
  categoryName: string;
}
```

**Calculated Metrics**:
```typescript
interface PerformanceSummary {
  overallScore: number; // Weighted average (1-4 scale)
  distribution: {
    great: number; // Count of ⭐ assessments
    ok: number; // Count of ✓ assessments
    needsWork: number; // Count of ⚠ assessments
    noEvidence: number; // Count of ? assessments
  };
  percentages: {
    great: number;
    ok: number;
    needsWork: number;
    noEvidence: number;
  };
  interpretation: 'excellent' | 'good' | 'fair' | 'needs-work';
}
```

**Score Calculation Logic**:
```typescript
// Weighted by importance
const calculateOverallScore = (assessments: Assessment[]): number => {
  const weightedSum = assessments.reduce((sum, assessment) => {
    const scoreValue = {
      'great': 4,
      'ok': 3,
      'needs-improvement': 2,
      'no-evidence': 1
    }[assessment.level];

    const importanceWeight = {
      'high': 3,
      'medium': 2,
      'low': 1
    }[assessment.criterion.importance];

    return sum + (scoreValue * importanceWeight);
  }, 0);

  const totalWeight = assessments.reduce((sum, assessment) => {
    const importanceWeight = {
      'high': 3,
      'medium': 2,
      'low': 1
    }[assessment.criterion.importance];
    return sum + importanceWeight;
  }, 0);

  return weightedSum / totalWeight; // Returns 1.0 - 4.0
};
```

**Interpretation Logic**:
```typescript
const getInterpretation = (score: number): string => {
  if (score >= 3.5) return 'Excellent';
  if (score >= 3.0) return 'Good';
  if (score >= 2.5) return 'Fair';
  return 'Needs Work';
};
```

**Visual Elements**:
- Large overall score display (text-4xl font-bold)
- Horizontal bar chart showing distribution
- Color-coded bars:
  - Great: green (`bg-green-500`)
  - OK: blue (`bg-blue-500`)
  - Needs Work: orange (`bg-orange-500`)
  - No Evidence: gray (`bg-gray-400`)
- Optional: Donut chart visualization
- Interpretation text with encouraging tone
- Neobrutalism card: 4px border, 8px shadow

**File Location**: `src/components/evaluation/PerformanceSummaryCard.tsx`

---

### 3. EvaluationGrid.tsx

**Purpose**: Display all criteria assessments in organized grid layout

**Design**:
```
┌─────────────────────────────────────────────────────────────┐
│  Assessment Results (15 criteria)                           │
│                                                              │
│  Filter: [All] [⭐ Great] [✓ OK] [⚠ Needs Work] [? Missing] │
│                                                              │
│  ┌──────────────────┐  ┌──────────────────┐  ┌────────────┐│
│  │ ⭐ Large Conf.  │  │ ⭐ High-Speed   │  │ ⭐ On-Site ││
│  │    Rooms        │  │    WiFi         │  │    Catering││
│  │                 │  │                 │  │            ││
│  │ [View Details]  │  │ [View Details]  │  │ [View...]  ││
│  └──────────────────┘  └──────────────────┘  └────────────┘│
│                                                              │
│  ┌──────────────────┐  ┌──────────────────┐  ┌────────────┐│
│  │ ✓ Event Planning│  │ ⚠ Parking       │  │ ? Business ││
│  │   Team          │  │   Facilities    │  │   Center   ││
│  │                 │  │                 │  │            ││
│  │ [View Details]  │  │ [View Details]  │  │ [View...]  ││
│  └──────────────────┘  └──────────────────┘  └────────────┘│
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

**Props**:
```typescript
interface EvaluationGridProps {
  assessments: Assessment[];
  onAssessmentClick?: (assessment: Assessment) => void;
  filterBy?: AssessmentLevel | 'all';
  sortBy?: 'importance' | 'level' | 'alphabetical';
}
```

**Grid Layout**:
- Desktop (1280px+): 3 columns
- Tablet (768px - 1279px): 2 columns
- Mobile (< 768px): 1 column
- Gap between cards: 16px
- Each card is clickable to open detail modal

**Filter Options** (Phase 1):
- All assessments
- ⭐ Great only
- ✓ OK only
- ⚠ Needs Improvement only
- ? No Evidence only

**Sort Options** (Phase 1):
- By importance (High → Medium → Low)
- By level (Great → No Evidence)
- Alphabetical (A-Z)

**Implementation Notes**:
- Use CSS Grid for layout
- Render AssessmentCard for each assessment
- Phase 0: Display all, no filtering
- Phase 1: Add filter/sort controls

**File Location**: `src/components/evaluation/EvaluationGrid.tsx`

---

### 4. AssessmentCard.tsx

**Purpose**: Display individual criterion assessment with icon and summary

**Design**:
```
┌────────────────────────────────────────┐
│  ⭐ Great                              │
│                                        │
│  📍 Large Conference Rooms             │
│                                        │
│  "Website prominently features 15     │
│   meeting rooms with AV equipment"     │
│                                        │
│  [View Evidence & Details]             │
│                                        │
│  Importance: 🔴 HIGH                   │
└────────────────────────────────────────┘
```

**Props**:
```typescript
interface AssessmentCardProps {
  assessment: {
    id: string;
    criterion: Criterion; // From SP_004
    level: AssessmentLevel; // 'great' | 'ok' | 'needs-improvement' | 'no-evidence'
    summary: string; // 1-2 sentence summary
    evidence: Evidence[]; // 2-4 evidence sources
    reasoning?: string; // Why this rating was assigned
  };
  onClick?: () => void;
  compact?: boolean; // Compact view for grid
}
```

**Visual Elements**:
- Large assessment icon at top (⭐/✓/⚠/?)
- Assessment level text below icon
- Criterion name (bold, text-lg)
- Criterion icon (emoji from criterion data)
- Summary excerpt (2 lines max, truncated)
- "View Details" button
- Importance badge at bottom
- Color-coded border based on assessment level:
  - Great: `border-green-500`
  - OK: `border-blue-500`
  - Needs Improvement: `border-orange-500`
  - No Evidence: `border-gray-400`
- Neobrutalism card: 3px border, 4px shadow
- Hover effect: shadow increase, slight lift

**Compact Mode**:
- Smaller padding
- Hide summary text
- Show only icon, criterion name, and level
- Useful for grid view

**File Location**: `src/components/evaluation/AssessmentCard.tsx`

---

### 5. AssessmentIcon.tsx

**Purpose**: Reusable icon component for assessment levels

**Design**:
```typescript
⭐ Great (score: 4)
✓ OK (score: 3)
⚠ Needs Improvement (score: 2)
? No Evidence (score: 1)
```

**Props**:
```typescript
interface AssessmentIconProps {
  level: AssessmentLevel;
  size?: 'small' | 'medium' | 'large';
  showLabel?: boolean; // Show text label next to icon
  className?: string;
}
```

**Icon Specifications**:
```typescript
const ASSESSMENT_ICONS = {
  'great': {
    icon: '⭐',
    label: 'Great',
    color: 'text-green-600',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-500'
  },
  'ok': {
    icon: '✓',
    label: 'OK',
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-500'
  },
  'needs-improvement': {
    icon: '⚠',
    label: 'Needs Improvement',
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-500'
  },
  'no-evidence': {
    icon: '?',
    label: 'No Evidence Found',
    color: 'text-gray-600',
    bgColor: 'bg-gray-50',
    borderColor: 'border-gray-400'
  }
};
```

**Size Variants**:
- Small: `text-xl` (for inline use)
- Medium: `text-3xl` (for cards)
- Large: `text-5xl` (for detail modal)

**Accessibility**:
- `aria-label` describing the assessment level
- Color + icon + text (not relying on color alone)

**File Location**: `src/components/evaluation/AssessmentIcon.tsx`

---

### 6. AssessmentDetailModal.tsx

**Purpose**: Detailed view of assessment with full evidence and reasoning

**Design**:
```
┌──────────────────────────────────────────────────────────────┐
│  [X Close]                                                   │
│                                                              │
│  ⭐ Great: Large Conference Rooms                           │
│                                                              │
│  📍 Criterion Details                                        │
│  Availability of multiple conference spaces (5-10 rooms)    │
│  with varying capacities (20-500 attendees), equipped       │
│  with modern AV technology and flexible layouts.            │
│                                                              │
│  Importance: 🔴 HIGH (Score: 9/10)                          │
│  Category: Facilities                                        │
│                                                              │
│  ─────────────────────────────────────────────────────────  │
│                                                              │
│  📊 Assessment Summary                                       │
│  "Your website prominently features 15 meeting rooms with   │
│   modern AV equipment. TripAdvisor reviews consistently     │
│   praise conference facilities. Strong evidence of meeting  │
│   this criterion."                                           │
│                                                              │
│  ─────────────────────────────────────────────────────────  │
│                                                              │
│  🔍 Evidence (4 sources)                                     │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  🌐 Hotel Website - Meetings Page                     │ │
│  │                                                         │ │
│  │  "15 state-of-the-art meeting rooms ranging from 20   │ │
│  │   to 500 capacity, all equipped with projectors,      │ │
│  │   screens, and high-speed internet."                  │ │
│  │                                                         │ │
│  │  🔗 View Source          Relevance: 98%  Date: Dec 2024│ │
│  └────────────────────────────────────────────────────────┘ │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  📍 TripAdvisor Review                                 │ │
│  │                                                         │ │
│  │  "Perfect venue for our annual conference. The meeting│ │
│  │   rooms were professional and well-equipped."          │ │
│  │                                                         │ │
│  │  🔗 View Source          Relevance: 92%  Date: Nov 2024│ │
│  └────────────────────────────────────────────────────────┘ │
│                                                              │
│  [... 2 more evidence cards ...]                            │
│                                                              │
│  ─────────────────────────────────────────────────────────  │
│                                                              │
│  💡 Why This Rating?                                         │
│  This criterion received a "Great" rating because your      │
│  hotel prominently features conference facilities across   │
│  multiple high-authority sources. The evidence is recent,  │
│  specific, and consistent.                                  │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

**Props**:
```typescript
interface AssessmentDetailModalProps {
  assessment: Assessment;
  isOpen: boolean;
  onClose: () => void;
}
```

**Modal Sections**:
1. **Header**: Assessment level, criterion name, close button
2. **Criterion Details**: Full description, importance, category
3. **Assessment Summary**: 2-3 sentence synthesis
4. **Evidence Section**: 2-4 evidence cards with sources
5. **Reasoning**: Why this rating was assigned

**Evidence Card Elements**:
- Source name with icon (🌐 website, 📍 review, 📰 article)
- Clickable URL (opens in new tab)
- Full excerpt (not truncated)
- Relevance score percentage
- Date of evidence (if available)
- Neobrutalist card styling

**Modal Behavior**:
- Opens when AssessmentCard is clicked
- Closes via X button, ESC key, or clicking backdrop
- Smooth fade-in/out animation
- Scrollable content area
- Fixed header with close button
- Mobile-responsive (full-screen on mobile)

**Implementation**:
- Use Radix UI Dialog or Headless UI Modal
- Trap focus inside modal when open
- Disable body scroll when open
- Accessible (ARIA labels, keyboard navigation)

**File Location**: `src/components/evaluation/AssessmentDetailModal.tsx`

---

### 7. QuickWinsSection.tsx

**Purpose**: Display 3-5 high-impact, low-effort improvement recommendations

**Design**:
```
┌──────────────────────────────────────────────────────────────┐
│  🚀 Quick Wins                                               │
│                                                              │
│  Easy improvements you can implement this week for maximum  │
│  impact on your online presence.                            │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  1. Add "High-Speed WiFi" to Homepage                 │ │
│  │                                                         │ │
│  │  Your website doesn't mention WiFi speed, but         │ │
│  │  conference guests need this assurance.                │ │
│  │                                                         │ │
│  │  Action: Add "1 Gbps fiber internet throughout        │ │
│  │  property" to homepage hero section.                  │ │
│  │                                                         │ │
│  │  Impact: 🔴 High    Effort: 🟢 Low (30 minutes)       │ │
│  │  Criterion: High-Speed WiFi (⚠ Needs Improvement)     │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  2. Update Google Business Profile with Parking Info  │ │
│  │                                                         │ │
│  │  Google shows "Parking: Unknown" but you have 200     │ │
│  │  spaces. This uncertainty loses bookings.              │ │
│  │                                                         │ │
│  │  Action: Update Google Business Profile to show       │ │
│  │  "Free parking - 200 spaces" in amenities.            │ │
│  │                                                         │ │
│  │  Impact: 🟡 Medium  Effort: 🟢 Low (15 minutes)       │ │
│  │  Criterion: Parking Facilities (? No Evidence)        │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                              │
│  [... 1-3 more quick win cards ...]                         │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

**Props**:
```typescript
interface QuickWinsSectionProps {
  quickWins: Recommendation[];
  assessments: Assessment[];
}
```

**Quick Win Selection Logic**:
```typescript
const selectQuickWins = (assessments: Assessment[]): Recommendation[] => {
  // Filter criteria that are:
  // 1. High or Medium importance
  // 2. Rated "Needs Improvement" or "No Evidence"
  // 3. Low implementation effort (content update, not infrastructure)

  const candidates = assessments.filter(a =>
    (a.criterion.importance === 'high' || a.criterion.importance === 'medium') &&
    (a.level === 'needs-improvement' || a.level === 'no-evidence') &&
    a.recommendedAction?.effort === 'low'
  );

  // Sort by impact score (importance * urgency)
  const sorted = candidates.sort((a, b) =>
    b.recommendedAction.impactScore - a.recommendedAction.impactScore
  );

  // Return top 3-5
  return sorted.slice(0, 5).map(a => a.recommendedAction);
};
```

**Recommendation Card Elements**:
- Number/priority indicator (1, 2, 3...)
- Recommendation title (action-oriented)
- Problem explanation (2-3 sentences)
- Specific action to take
- Impact level indicator (High/Medium/Low)
- Effort level indicator (Low/Medium with time estimate)
- Related criterion name and current rating
- Neobrutalist card: 3px border, 6px shadow
- Hover effect for interactivity

**Impact Indicators**:
- High: `🔴 High Impact` (red)
- Medium: `🟡 Medium Impact` (yellow)
- Low: `🟢 Low Impact` (green)

**Effort Indicators**:
- Low: `🟢 Low (< 1 hour)`
- Medium: `🟡 Medium (1-3 hours)`
- High: `🔴 High (> 1 day)`

**File Location**: `src/components/evaluation/QuickWinsSection.tsx`

---

### 8. LongTermPlanSection.tsx

**Purpose**: Display 3-5 strategic, high-effort improvement recommendations

**Design**:
```
┌──────────────────────────────────────────────────────────────┐
│  📈 Long-Term Improvement Plan                               │
│                                                              │
│  Strategic investments that will transform your positioning │
│  over the next 3-6 months.                                  │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  1. Professional Conference Facility Photography       │ │
│  │                                                         │ │
│  │  Your website shows only guest rooms. Potential        │ │
│  │  conference bookers can't visualize the spaces.        │ │
│  │                                                         │ │
│  │  Action Plan:                                          │ │
│  │  • Hire professional photographer ($1,500-3,000)      │ │
│  │  • Shoot 20-30 images of conference rooms, setups    │ │
│  │  • Include various room configurations                │ │
│  │  • Update website, Google, and booking platforms     │ │
│  │                                                         │ │
│  │  Why It Matters: Visual proof is critical for        │ │
│  │  conference bookings. This addresses your #1          │ │
│  │  weakness in the category.                            │ │
│  │                                                         │ │
│  │  Impact: 🔴 High    Effort: 4-6 weeks                 │ │
│  │  Budget: $$$ ($1,500-3,000)                           │ │
│  │  Criterion: Large Conference Rooms (⚠ Needs Work)     │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  2. Develop Dedicated Meetings & Events Web Page      │ │
│  │                                                         │ │
│  │  Conference planners can't find event info on your    │ │
│  │  site. They leave and book elsewhere.                 │ │
│  │                                                         │ │
│  │  Action Plan:                                          │ │
│  │  • Create /meetings page with room specs, capacities │ │
│  │  • Add downloadable venue guide PDF                   │ │
│  │  • Include inquiry form for planners                  │ │
│  │  • SEO optimize for "conference venue [city]"        │ │
│  │                                                         │ │
│  │  Why It Matters: Dedicated landing page improves     │ │
│  │  conversion by 40-60% for conference bookings.        │ │
│  │                                                         │ │
│  │  Impact: 🔴 High    Effort: 6-8 weeks                 │ │
│  │  Budget: $$-$$$ ($500-2,000 for web design)          │ │
│  │  Criterion: Multiple criteria improved                │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                              │
│  [... 1-3 more strategic recommendations ...]               │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

**Props**:
```typescript
interface LongTermPlanSectionProps {
  longTermRecommendations: Recommendation[];
  assessments: Assessment[];
}
```

**Long-Term Selection Logic**:
```typescript
const selectLongTermPlan = (assessments: Assessment[]): Recommendation[] => {
  // Filter criteria that are:
  // 1. High importance
  // 2. Rated "Needs Improvement" or "No Evidence"
  // 3. Medium or High implementation effort

  const candidates = assessments.filter(a =>
    a.criterion.importance === 'high' &&
    (a.level === 'needs-improvement' || a.level === 'no-evidence') &&
    (a.recommendedAction?.effort === 'medium' || a.recommendedAction?.effort === 'high')
  );

  // Sort by strategic importance
  const sorted = candidates.sort((a, b) =>
    b.recommendedAction.strategicValue - a.recommendedAction.strategicValue
  );

  // Return top 3-5
  return sorted.slice(0, 5).map(a => a.recommendedAction);
};
```

**Recommendation Card Elements**:
- Number/priority indicator
- Recommendation title
- Problem statement (2-3 sentences)
- Multi-step action plan (bulleted list)
- "Why It Matters" section with ROI explanation
- Impact level (always High or Medium for long-term)
- Effort estimate (weeks or months)
- Budget estimate ($/$$/$$$)
- Related criterion(s)
- Neobrutalist card: 3px border, 6px shadow

**Budget Indicators**:
- $ Low: < $500
- $$ Medium: $500-2,000
- $$$ High: > $2,000

**Timeline Indicators**:
- Show as "X-Y weeks" or "X-Y months"
- Color-code by urgency
- Include dependencies if applicable

**File Location**: `src/components/evaluation/LongTermPlanSection.tsx`

---

### 9. RecommendationCard.tsx

**Purpose**: Reusable card component for displaying recommendations

**Design**:
```
┌──────────────────────────────────────────┐
│  1. [Recommendation Title]               │
│                                          │
│  [Problem description]                   │
│                                          │
│  Action: [Specific action to take]       │
│                                          │
│  Impact: 🔴 High    Effort: 🟢 Low       │
│  Criterion: [Related criterion]          │
└──────────────────────────────────────────┘
```

**Props**:
```typescript
interface RecommendationCardProps {
  recommendation: {
    id: string;
    title: string;
    problem: string;
    action: string | string[]; // Single action or multi-step plan
    impact: 'high' | 'medium' | 'low';
    effort: 'low' | 'medium' | 'high';
    timeEstimate?: string; // "30 minutes", "4-6 weeks"
    budget?: string; // "$", "$$", "$$$"
    relatedCriterion: string; // Criterion name
    reasoning?: string; // "Why It Matters" section
  };
  priority: number; // 1, 2, 3, etc.
  type: 'quick-win' | 'long-term';
}
```

**Visual Elements**:
- Priority number in circle (left side)
- Bold title (text-xl)
- Problem description
- Action section (single line or bulleted list)
- Impact and effort badges
- Optional reasoning section
- Related criterion link (clickable to scroll to assessment)
- Neobrutalist styling
- Hover effect

**Card Variants**:
- **Quick Win**: Lighter background, green accent
- **Long-Term**: White background, blue accent

**File Location**: `src/components/evaluation/RecommendationCard.tsx`

---

### 10. EvaluationFlow.tsx

**Purpose**: Main orchestrator component managing entire evaluation flow

**State Machine**:
```
idle → loading → evaluation_complete → recommendations_viewed

States:
- idle: Initial state (shouldn't be visible)
- loading: EvaluationLoadingAnimation (5 seconds)
- evaluation_complete: Shows performance summary, grid, and recommendations
- recommendations_viewed: User has scrolled through all sections
```

**Props**:
```typescript
interface EvaluationFlowProps {
  hotel: Hotel; // From SP_002
  category: Category; // From SP_003
  criteria: Criterion[]; // From SP_004
  onComplete?: () => void; // Optional callback when user reviews everything
  initialEvaluation?: EvaluationResult; // For testing
}
```

**Component Structure**:
```typescript
export const EvaluationFlow = ({
  hotel,
  category,
  criteria,
  onComplete,
  initialEvaluation
}) => {
  const [flowState, setFlowState] = useState<EvaluationFlowState>(
    initialEvaluation ? 'evaluation_complete' : 'loading'
  );
  const [evaluationResult, setEvaluationResult] = useState<EvaluationResult | null>(
    initialEvaluation || null
  );
  const [selectedAssessment, setSelectedAssessment] = useState<Assessment | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  // Auto-start evaluation on mount
  useEffect(() => {
    if (!initialEvaluation && flowState === 'loading') {
      performEvaluation();
    }
  }, []);

  const performEvaluation = async () => {
    // Fetch from evaluationService (mock data)
    const result = await evaluateCriteria(
      hotel.id,
      category.id,
      criteria
    );
    setEvaluationResult(result);
    setFlowState('evaluation_complete');
  };

  const handleAssessmentClick = (assessment: Assessment) => {
    setSelectedAssessment(assessment);
    setIsDetailModalOpen(true);
  };

  const handleCloseDetailModal = () => {
    setIsDetailModalOpen(false);
    setSelectedAssessment(null);
  };

  // Render based on state
  switch (flowState) {
    case 'loading':
      return (
        <EvaluationLoadingAnimation
          hotelName={hotel.fullName}
          totalCriteria={criteria.length}
          categoryName={category.name}
        />
      );

    case 'evaluation_complete':
      if (!evaluationResult) return null;

      return (
        <div className="min-h-screen bg-white">
          {/* Page Header */}
          <div className="bg-gradient-to-r from-primary-blue to-primary-purple py-12 px-4">
            <div className="max-w-7xl mx-auto text-center text-white">
              <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">
                Your Online Presence Analysis
              </h1>
              <p className="text-xl md:text-2xl">
                {hotel.fullName} • {category.name}
              </p>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 py-12 space-y-16">
            {/* Performance Summary */}
            <section id="summary">
              <PerformanceSummaryCard
                assessments={evaluationResult.assessments}
                hotelName={hotel.fullName}
                categoryName={category.name}
              />
            </section>

            {/* Quick Wins */}
            <section id="quick-wins">
              <QuickWinsSection
                quickWins={evaluationResult.quickWins}
                assessments={evaluationResult.assessments}
              />
            </section>

            {/* Long-Term Plan */}
            <section id="long-term">
              <LongTermPlanSection
                longTermRecommendations={evaluationResult.longTermPlan}
                assessments={evaluationResult.assessments}
              />
            </section>

            {/* Detailed Assessments */}
            <section id="assessments">
              <div className="space-y-6">
                <h2 className="text-3xl font-heading font-bold text-center">
                  Detailed Assessment Results
                </h2>
                <p className="text-lg text-gray-600 text-center max-w-3xl mx-auto">
                  Click any criterion to see the evidence and reasoning behind its assessment.
                </p>
                <EvaluationGrid
                  assessments={evaluationResult.assessments}
                  onAssessmentClick={handleAssessmentClick}
                />
              </div>
            </section>

            {/* Next Steps CTA */}
            <section id="next-steps" className="text-center py-12">
              <div className="max-w-2xl mx-auto space-y-6">
                <h2 className="text-3xl font-heading font-bold">
                  Ready to Improve Your Online Presence?
                </h2>
                <p className="text-lg text-gray-600">
                  Start with one quick win this week and watch your visibility improve.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    variant="primary"
                    size="large"
                    onClick={() => {
                      // Phase 1: Export full report
                      alert('Full report export coming in Phase 1');
                    }}
                  >
                    Download Full Report (PDF)
                  </Button>
                  <Button
                    variant="secondary"
                    size="large"
                    onClick={() => {
                      // Phase 2: Save to account
                      alert('Save to account coming in Phase 2');
                    }}
                  >
                    Save Analysis to Account
                  </Button>
                </div>
              </div>
            </section>
          </div>

          {/* Assessment Detail Modal */}
          {selectedAssessment && (
            <AssessmentDetailModal
              assessment={selectedAssessment}
              isOpen={isDetailModalOpen}
              onClose={handleCloseDetailModal}
            />
          )}
        </div>
      );

    default:
      return null;
  }
};
```

**File Location**: `src/components/evaluation/EvaluationFlow.tsx`

---

## Service Layer

### evaluationService.ts

**Purpose**: Fetch criteria evaluation results from mock JSON

**File Location**: `src/services/evaluationService.ts`

**Functions**:

```typescript
/**
 * Evaluates hotel performance on all criteria
 * In Phase 0: Returns mock data with 5 second delay
 * In Phase 1: Calls n8n webhook (may take 2-3 minutes)
 */
export async function evaluateCriteria(
  hotelId: string,
  categoryId: string,
  criteria: Criterion[]
): Promise<EvaluationResult> {
  // Simulate API delay (5 seconds for mock)
  await new Promise(resolve => setTimeout(resolve, 5000));

  // Load mock data
  const mockData = await import('@/data/mock/criteriaEvaluation.json');

  // Find evaluation for this hotel
  const result = mockData.evaluations?.find(
    eval => eval.hotelId === hotelId && eval.categoryId === categoryId
  ) || mockData.default;

  return {
    success: true,
    hotelId: hotelId,
    categoryId: categoryId,
    assessments: result.assessments,
    performanceSummary: calculatePerformanceSummary(result.assessments),
    quickWins: result.quickWins || [],
    longTermPlan: result.longTermPlan || [],
    metadata: {
      evaluatedAt: new Date().toISOString(),
      totalCriteria: criteria.length,
      sourcesAnalyzed: result.metadata?.sourcesAnalyzed || 0,
      confidence: result.metadata?.confidence || 0.85
    }
  };
}

/**
 * Calculate performance summary from assessments
 */
function calculatePerformanceSummary(assessments: Assessment[]): PerformanceSummary {
  const distribution = {
    great: assessments.filter(a => a.level === 'great').length,
    ok: assessments.filter(a => a.level === 'ok').length,
    needsWork: assessments.filter(a => a.level === 'needs-improvement').length,
    noEvidence: assessments.filter(a => a.level === 'no-evidence').length
  };

  const total = assessments.length;
  const percentages = {
    great: Math.round((distribution.great / total) * 100),
    ok: Math.round((distribution.ok / total) * 100),
    needsWork: Math.round((distribution.needsWork / total) * 100),
    noEvidence: Math.round((distribution.noEvidence / total) * 100)
  };

  // Calculate weighted overall score
  const scoreValues = { 'great': 4, 'ok': 3, 'needs-improvement': 2, 'no-evidence': 1 };
  const importanceWeights = { 'high': 3, 'medium': 2, 'low': 1 };

  const weightedSum = assessments.reduce((sum, assessment) => {
    const score = scoreValues[assessment.level];
    const weight = importanceWeights[assessment.criterion.importance];
    return sum + (score * weight);
  }, 0);

  const totalWeight = assessments.reduce((sum, assessment) => {
    return sum + importanceWeights[assessment.criterion.importance];
  }, 0);

  const overallScore = weightedSum / totalWeight;

  const interpretation =
    overallScore >= 3.5 ? 'excellent' :
    overallScore >= 3.0 ? 'good' :
    overallScore >= 2.5 ? 'fair' : 'needs-work';

  return {
    overallScore,
    distribution,
    percentages,
    interpretation
  };
}
```

**Error Handling**:
```typescript
try {
  const result = await evaluateCriteria(hotelId, categoryId, criteria);
  return result;
} catch (error) {
  console.error('Criteria evaluation failed:', error);
  return {
    success: false,
    error: 'Unable to evaluate criteria. Please try again.',
    assessments: [],
    quickWins: [],
    longTermPlan: []
  };
}
```

---

### recommendationService.ts

**Purpose**: Parse and prioritize recommendations from assessment results

**File Location**: `src/services/recommendationService.ts`

**Functions**:

```typescript
/**
 * Generate quick win recommendations from assessments
 */
export function generateQuickWins(assessments: Assessment[]): Recommendation[] {
  // Filter for quick win candidates
  const candidates = assessments.filter(a =>
    (a.criterion.importance === 'high' || a.criterion.importance === 'medium') &&
    (a.level === 'needs-improvement' || a.level === 'no-evidence') &&
    a.recommendedAction?.effort === 'low'
  );

  // Sort by impact score
  const sorted = candidates.sort((a, b) => {
    const impactA = a.recommendedAction?.impactScore || 0;
    const impactB = b.recommendedAction?.impactScore || 0;
    return impactB - impactA;
  });

  // Return top 3-5
  return sorted.slice(0, 5).map(a => a.recommendedAction!);
}

/**
 * Generate long-term plan recommendations from assessments
 */
export function generateLongTermPlan(assessments: Assessment[]): Recommendation[] {
  // Filter for strategic candidates
  const candidates = assessments.filter(a =>
    a.criterion.importance === 'high' &&
    (a.level === 'needs-improvement' || a.level === 'no-evidence') &&
    (a.recommendedAction?.effort === 'medium' || a.recommendedAction?.effort === 'high')
  );

  // Sort by strategic value
  const sorted = candidates.sort((a, b) => {
    const valueA = a.recommendedAction?.strategicValue || 0;
    const valueB = b.recommendedAction?.strategicValue || 0;
    return valueB - valueA;
  });

  // Return top 3-5
  return sorted.slice(0, 5).map(a => a.recommendedAction!);
}

/**
 * Calculate impact score for a recommendation
 */
export function calculateImpactScore(
  criterion: Criterion,
  currentLevel: AssessmentLevel,
  effort: 'low' | 'medium' | 'high'
): number {
  // Base score on importance
  const importanceScore = {
    'high': 10,
    'medium': 6,
    'low': 3
  }[criterion.importance];

  // Multiply by gap (how far from "great")
  const gapMultiplier = {
    'no-evidence': 4,
    'needs-improvement': 3,
    'ok': 2,
    'great': 1
  }[currentLevel];

  // Divide by effort (favor low-effort)
  const effortDivisor = {
    'low': 1,
    'medium': 1.5,
    'high': 2.5
  }[effort];

  return (importanceScore * gapMultiplier) / effortDivisor;
}
```

---

## Mock Data Structure

### File: src/data/mock/criteriaEvaluation.json

**Structure**:
```json
{
  "evaluations": [
    {
      "hotelId": "grand-palace-hotel-ny",
      "categoryId": "conference-hotel",
      "assessments": [
        {
          "id": "eval-001",
          "criterionId": "conf-001",
          "criterion": {
            "id": "conf-001",
            "name": "Large Conference Rooms",
            "description": "Availability of multiple conference spaces (5-10 rooms) with varying capacities (20-500 attendees), equipped with modern AV technology and flexible layouts.",
            "importance": "high",
            "importanceScore": 9,
            "category": "facilities",
            "icon": "📍"
          },
          "level": "great",
          "summary": "Website prominently features 15 meeting rooms with modern AV equipment and flexible configurations. TripAdvisor reviews consistently praise conference facilities.",
          "evidence": [
            {
              "source": "Hotel Website - Meetings Page",
              "url": "https://www.grandpalacehotel.com/meetings",
              "excerpt": "15 state-of-the-art meeting rooms ranging from 20 to 500 capacity, all equipped with projectors, screens, high-speed internet, and professional AV support.",
              "relevance": 0.98,
              "date": "2024-12-01"
            },
            {
              "source": "TripAdvisor Review",
              "url": "https://www.tripadvisor.com/example-review-1",
              "excerpt": "Perfect venue for our annual conference. The 15 meeting rooms were well-equipped and the event planning team was exceptional.",
              "relevance": 0.92,
              "date": "2024-11-15"
            },
            {
              "source": "Google Reviews",
              "url": "https://www.google.com/maps/example",
              "excerpt": "Hosted our tech conference here. Great facilities, reliable WiFi, and flexible meeting spaces for 20-500 attendees.",
              "relevance": 0.89,
              "date": "2024-10-20"
            }
          ],
          "reasoning": "This criterion received a 'Great' rating because the hotel prominently features extensive conference facilities across multiple high-authority sources. The evidence is recent, specific, and consistent.",
          "recommendedAction": null
        },
        {
          "id": "eval-002",
          "criterionId": "conf-002",
          "criterion": {
            "id": "conf-002",
            "name": "High-Speed WiFi",
            "description": "Enterprise-grade wireless internet throughout the property, capable of supporting 100+ simultaneous connections without degradation.",
            "importance": "high",
            "importanceScore": 10,
            "category": "technology",
            "icon": "💻"
          },
          "level": "needs-improvement",
          "summary": "Website mentions WiFi but doesn't specify speed or capacity. Reviews mention 'good WiFi' but no technical details visible online.",
          "evidence": [
            {
              "source": "Hotel Website - Amenities",
              "url": "https://www.grandpalacehotel.com/amenities",
              "excerpt": "Complimentary WiFi throughout the property.",
              "relevance": 0.45,
              "date": "2024-12-01"
            },
            {
              "source": "TripAdvisor Review",
              "url": "https://www.tripadvisor.com/example-review-2",
              "excerpt": "WiFi was good enough for video calls in my room.",
              "relevance": 0.52,
              "date": "2024-11-10"
            }
          ],
          "reasoning": "While WiFi is mentioned, the lack of technical specifications (speed, bandwidth, capacity) is a weakness for a conference hotel where connectivity is critical.",
          "recommendedAction": {
            "id": "rec-001",
            "title": "Add WiFi Speed Specifications to Website",
            "problem": "Your website doesn't mention WiFi speed or capacity, but conference guests need this assurance before booking.",
            "action": "Add '1 Gbps fiber internet throughout property, supporting 500+ simultaneous connections' to homepage hero section and meetings page.",
            "impact": "high",
            "effort": "low",
            "timeEstimate": "30 minutes",
            "budget": null,
            "relatedCriterion": "High-Speed WiFi",
            "reasoning": "Adding technical specifications builds confidence for conference planners. This is a high-impact, zero-cost improvement that addresses a critical criterion.",
            "impactScore": 30,
            "strategicValue": 15
          }
        },
        {
          "id": "eval-006",
          "criterionId": "conf-006",
          "criterion": {
            "id": "conf-006",
            "name": "Ample Parking",
            "description": "On-site or adjacent parking for 100+ vehicles, including accessible spaces and potential for valet service.",
            "importance": "medium",
            "importanceScore": 6,
            "category": "facilities",
            "icon": "🅿️"
          },
          "level": "no-evidence",
          "summary": "No mention of parking on website, Google Business Profile, or in reviews. Unclear if parking exists or what capacity is.",
          "evidence": [],
          "reasoning": "Complete absence of parking information online is a red flag for event planners who need to ensure attendee access.",
          "recommendedAction": {
            "id": "rec-002",
            "title": "Update Google Business Profile with Parking Info",
            "problem": "Google shows 'Parking: Unknown' but you have 200 spaces. This uncertainty loses bookings.",
            "action": "Update Google Business Profile to show 'Free parking - 200 spaces' in amenities section.",
            "impact": "medium",
            "effort": "low",
            "timeEstimate": "15 minutes",
            "budget": null,
            "relatedCriterion": "Ample Parking",
            "reasoning": "Quick fix that removes a booking barrier. Many planners filter by parking availability.",
            "impactScore": 24,
            "strategicValue": 8
          }
        },
        {
          "id": "eval-009",
          "criterionId": "conf-009",
          "criterion": {
            "id": "conf-009",
            "name": "Business Center Services",
            "description": "Printing, copying, scanning, and administrative support available 24/7.",
            "importance": "low",
            "importanceScore": 4,
            "category": "services",
            "icon": "🖨️"
          },
          "level": "ok",
          "summary": "Website mentions business center but hours and services unclear. One review mentions 'convenient business services'.",
          "evidence": [
            {
              "source": "Hotel Website - Services",
              "url": "https://www.grandpalacehotel.com/services",
              "excerpt": "Business center available to all guests.",
              "relevance": 0.60,
              "date": "2024-12-01"
            },
            {
              "source": "Google Review",
              "url": "https://www.google.com/maps/example-2",
              "excerpt": "Business center was convenient for printing boarding passes.",
              "relevance": 0.55,
              "date": "2024-09-12"
            }
          ],
          "reasoning": "Basic mention exists but lacks detail. Given low importance for conference hotels, 'OK' rating is appropriate.",
          "recommendedAction": null
        }
      ],
      "quickWins": [
        {
          "id": "rec-001",
          "title": "Add WiFi Speed Specifications to Website",
          "problem": "Your website doesn't mention WiFi speed or capacity, but conference guests need this assurance before booking.",
          "action": "Add '1 Gbps fiber internet throughout property, supporting 500+ simultaneous connections' to homepage hero section and meetings page.",
          "impact": "high",
          "effort": "low",
          "timeEstimate": "30 minutes",
          "budget": null,
          "relatedCriterion": "High-Speed WiFi",
          "reasoning": "Adding technical specifications builds confidence for conference planners. This is a high-impact, zero-cost improvement that addresses a critical criterion.",
          "impactScore": 30,
          "strategicValue": 15
        },
        {
          "id": "rec-002",
          "title": "Update Google Business Profile with Parking Info",
          "problem": "Google shows 'Parking: Unknown' but you have 200 spaces. This uncertainty loses bookings.",
          "action": "Update Google Business Profile to show 'Free parking - 200 spaces' in amenities section.",
          "impact": "medium",
          "effort": "low",
          "timeEstimate": "15 minutes",
          "budget": null,
          "relatedCriterion": "Ample Parking",
          "reasoning": "Quick fix that removes a booking barrier. Many planners filter by parking availability.",
          "impactScore": 24,
          "strategicValue": 8
        },
        {
          "id": "rec-003",
          "title": "Add Catering Menu to Website",
          "problem": "Event planners can't preview catering options online. They move to competitors with visible menus.",
          "action": "Upload PDF of catering menus (breakfast, lunch, breaks, dinner) to meetings page with downloadable link.",
          "impact": "medium",
          "effort": "low",
          "timeEstimate": "1 hour",
          "budget": null,
          "relatedCriterion": "On-Site Catering Services",
          "reasoning": "Planners want to preview menus before inquiring. Easy win that improves conversion.",
          "impactScore": 22,
          "strategicValue": 10
        }
      ],
      "longTermPlan": [
        {
          "id": "rec-101",
          "title": "Professional Conference Facility Photography",
          "problem": "Your website shows only guest rooms. Potential conference bookers can't visualize the meeting spaces.",
          "action": [
            "Hire professional photographer ($1,500-3,000)",
            "Shoot 20-30 images of conference rooms in various setups",
            "Include room configurations (theater, classroom, banquet, boardroom)",
            "Update website, Google Business Profile, and all booking platforms"
          ],
          "impact": "high",
          "effort": "high",
          "timeEstimate": "4-6 weeks",
          "budget": "$$$",
          "relatedCriterion": "Large Conference Rooms",
          "reasoning": "Visual proof is critical for conference bookings. Professional photos addressing room layouts, capacity, and AV equipment will dramatically improve conversion. This addresses your #1 weakness in the category.",
          "impactScore": 45,
          "strategicValue": 95
        },
        {
          "id": "rec-102",
          "title": "Develop Dedicated Meetings & Events Web Page",
          "problem": "Conference planners can't find event information on your site. They leave and book elsewhere.",
          "action": [
            "Create /meetings landing page with room specs, capacities, floor plans",
            "Add downloadable venue guide PDF with technical specs",
            "Include inquiry form specifically for event planners",
            "SEO optimize for 'conference venue [city]' and related terms",
            "Add testimonials from past conference clients"
          ],
          "impact": "high",
          "effort": "medium",
          "timeEstimate": "6-8 weeks",
          "budget": "$$-$$$",
          "relatedCriterion": "Multiple criteria improved",
          "reasoning": "Dedicated landing page improves conversion by 40-60% for conference bookings. This is a foundational investment that addresses multiple criteria simultaneously and positions you competitively.",
          "impactScore": 42,
          "strategicValue": 88
        },
        {
          "id": "rec-103",
          "title": "Implement Hybrid Event Technology Package",
          "problem": "No mention of livestreaming or hybrid event capabilities. You're missing post-pandemic demand.",
          "action": [
            "Install professional livestreaming equipment in 2-3 main rooms",
            "Partner with AV vendor for hybrid event support",
            "Create 'Hybrid Events' section on meetings page",
            "Train staff on hybrid event coordination"
          ],
          "impact": "medium",
          "effort": "high",
          "timeEstimate": "8-12 weeks",
          "budget": "$$$",
          "relatedCriterion": "Hybrid Event Capabilities",
          "reasoning": "Hybrid events are growing 35% annually. This investment future-proofs your offering and opens new revenue streams.",
          "impactScore": 35,
          "strategicValue": 72
        }
      ],
      "metadata": {
        "evaluatedAt": "2024-12-18T15:00:00Z",
        "totalCriteria": 15,
        "sourcesAnalyzed": 47,
        "confidence": 0.88
      }
    }
  ],
  "default": {
    "hotelId": "unknown",
    "categoryId": "full-service-hotel",
    "assessments": [],
    "quickWins": [],
    "longTermPlan": [],
    "metadata": {
      "evaluatedAt": "2024-12-18T15:00:00Z",
      "totalCriteria": 0,
      "sourcesAnalyzed": 0,
      "confidence": 0.0
    }
  }
}
```

**Notes**:
- Include 15 assessments (matching conference-hotel criteria from SP_004)
- Distribution: 7 Great, 4 OK, 3 Needs Improvement, 1 No Evidence
- 3-5 quick wins with specific actions
- 3-5 long-term recommendations with multi-step plans
- Evidence sources with real-looking URLs
- Reasoning for each assessment

---

## TypeScript Types

### File: src/types/evaluation.types.ts

```typescript
/**
 * Evaluation Types for SP_006
 * Defines all evaluation and recommendation interfaces
 */

import { Criterion } from './criteria.types';
import { Evidence } from './category.types';

export type AssessmentLevel =
  | 'great'              // ⭐ Score: 4
  | 'ok'                 // ✓ Score: 3
  | 'needs-improvement'  // ⚠ Score: 2
  | 'no-evidence';       // ? Score: 1

export interface Assessment {
  id: string;
  criterionId: string;
  criterion: Criterion;
  level: AssessmentLevel;
  summary: string; // 2-3 sentence summary
  evidence: Evidence[]; // 0-4 evidence sources
  reasoning?: string; // Why this rating was assigned
  recommendedAction?: Recommendation;
}

export interface Recommendation {
  id: string;
  title: string; // Action-oriented title
  problem: string; // 2-3 sentence problem statement
  action: string | string[]; // Single action or multi-step plan
  impact: 'high' | 'medium' | 'low';
  effort: 'low' | 'medium' | 'high';
  timeEstimate?: string; // "30 minutes", "4-6 weeks"
  budget?: string; // "$", "$$", "$$$"
  relatedCriterion: string; // Criterion name
  reasoning?: string; // "Why It Matters" section
  impactScore?: number; // Calculated priority score (0-100)
  strategicValue?: number; // Long-term value score (0-100)
}

export interface PerformanceSummary {
  overallScore: number; // 1.0 - 4.0 (weighted average)
  distribution: {
    great: number; // Count
    ok: number;
    needsWork: number;
    noEvidence: number;
  };
  percentages: {
    great: number; // 0-100
    ok: number;
    needsWork: number;
    noEvidence: number;
  };
  interpretation: 'excellent' | 'good' | 'fair' | 'needs-work';
}

export interface EvaluationResult {
  success: boolean;
  hotelId: string;
  categoryId: string;
  assessments: Assessment[];
  performanceSummary?: PerformanceSummary;
  quickWins: Recommendation[];
  longTermPlan: Recommendation[];
  metadata?: {
    evaluatedAt: string; // ISO date
    totalCriteria: number;
    sourcesAnalyzed: number;
    confidence: number; // 0.0 - 1.0
  };
  error?: string;
}

export type EvaluationFlowState =
  | 'idle'
  | 'loading'
  | 'evaluation_complete'
  | 'recommendations_viewed'
  | 'error';

/**
 * Assessment Icons and Colors
 */
export const ASSESSMENT_CONFIG = {
  'great': {
    icon: '⭐',
    label: 'Great',
    score: 4,
    color: 'text-green-600',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-500',
    description: 'Excellently addressed online'
  },
  'ok': {
    icon: '✓',
    label: 'OK',
    score: 3,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-500',
    description: 'Present but could be improved'
  },
  'needs-improvement': {
    icon: '⚠',
    label: 'Needs Improvement',
    score: 2,
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-500',
    description: 'Weak or unclear online'
  },
  'no-evidence': {
    icon: '?',
    label: 'No Evidence Found',
    score: 1,
    color: 'text-gray-600',
    bgColor: 'bg-gray-50',
    borderColor: 'border-gray-400',
    description: 'Not mentioned online'
  }
} as const;
```

---

## User Flow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                     EVALUATION FLOW                         │
└─────────────────────────────────────────────────────────────┘

Criteria Reviewed (from SP_004)
         ↓
┌─────────────────────────┐
│  EvaluationLoading      │  (5 seconds)
│  Animation              │  "Analyzing criterion X of Y..."
└─────────────────────────┘
         ↓
┌─────────────────────────┐
│  Performance Summary    │  Overall score: 3.2/4.0
│  Card                   │  Distribution: 7⭐ 4✓ 3⚠ 1?
└─────────────────────────┘
         ↓
┌─────────────────────────┐
│  Quick Wins Section     │  3-5 high-impact, low-effort
│                         │  recommendations
└─────────────────────────┘
         ↓
┌─────────────────────────┐
│  Long-Term Plan         │  3-5 strategic improvements
│  Section                │  with timelines & budgets
└─────────────────────────┘
         ↓
┌─────────────────────────┐
│  Evaluation Grid        │  All 15 assessments
│                         │  Click to view details
└─────────────────────────┘
         ↓
    (User clicks assessment)
         ↓
┌─────────────────────────┐
│  Assessment Detail      │  Full evidence, reasoning
│  Modal                  │  Clickable sources
└─────────────────────────┘
         ↓
┌─────────────────────────┐
│  Next Steps CTA         │  Download PDF, Save to Account
└─────────────────────────┘
         ↓
    [Phase 1: Export/Save]
    [Phase 2: Track Progress]
```

---

## Assessment Level Logic

### 4-Level System Explained

**⭐ Great (Score: 4)**
- **Meaning**: Criterion is prominently featured and well-addressed online
- **Evidence**: 3-4 high-quality sources with specific details
- **Example**: "Website clearly states '1 Gbps fiber internet', reviews praise WiFi speed"
- **Recommendation**: None (maintain current approach)

**✓ OK (Score: 3)**
- **Meaning**: Criterion is mentioned but lacks detail or emphasis
- **Evidence**: 2-3 sources with generic mentions
- **Example**: "Website says 'WiFi available', reviews mention 'good internet'"
- **Recommendation**: Enhance visibility/detail (usually quick wins)

**⚠ Needs Improvement (Score: 2)**
- **Meaning**: Criterion is barely mentioned or unclear online
- **Evidence**: 1-2 weak sources with vague references
- **Example**: "Amenities list includes 'internet' but no details, few reviews mention it"
- **Recommendation**: Required action (quick wins or long-term)

**? No Evidence Found (Score: 1)**
- **Meaning**: No mention of criterion found in online presence
- **Evidence**: 0 sources or contradictory information
- **Example**: "Parking not mentioned anywhere, Google says 'Unknown'"
- **Recommendation**: Critical gap to address (prioritize)

---

## Quick Wins vs Long-Term Logic

### Quick Wins Selection Criteria

**Must Meet All**:
1. Criterion importance: High OR Medium
2. Current rating: Needs Improvement OR No Evidence
3. Implementation effort: Low (< 1 day)
4. Cost: Low or zero
5. Impact: High or Medium

**Typical Quick Wins**:
- Add text/specs to existing website pages
- Update Google Business Profile info
- Upload PDFs (menus, guides)
- Update social media bios
- Add content to existing platforms

**Time Investment**: Minutes to hours
**Budget**: $0 - $100
**Expected Results**: Immediate improvement in online visibility

---

### Long-Term Plan Selection Criteria

**Must Meet All**:
1. Criterion importance: High
2. Current rating: Needs Improvement OR No Evidence
3. Implementation effort: Medium or High (> 1 week)
4. Strategic value: High (addresses multiple criteria or core positioning)

**Typical Long-Term Items**:
- Professional photography/videography
- Website redesign or new pages
- Infrastructure investments (AV equipment, signage)
- Content marketing campaigns
- Partnership development

**Time Investment**: Weeks to months
**Budget**: $500 - $10,000+
**Expected Results**: Transformational improvement over 3-6 months

---

## Performance Summary Calculations

### Overall Score Formula

```typescript
// Weighted scoring algorithm
function calculateOverallScore(assessments: Assessment[]): number {
  // Score values
  const scoreValues = {
    'great': 4,
    'ok': 3,
    'needs-improvement': 2,
    'no-evidence': 1
  };

  // Importance weights
  const importanceWeights = {
    'high': 3,
    'medium': 2,
    'low': 1
  };

  // Calculate weighted sum
  const weightedSum = assessments.reduce((sum, assessment) => {
    const score = scoreValues[assessment.level];
    const weight = importanceWeights[assessment.criterion.importance];
    return sum + (score * weight);
  }, 0);

  // Calculate total weight
  const totalWeight = assessments.reduce((sum, assessment) => {
    return sum + importanceWeights[assessment.criterion.importance];
  }, 0);

  // Return weighted average
  return weightedSum / totalWeight;
}

// Example calculation:
// 5 High criteria (weight 3): 2 Great (4), 2 OK (3), 1 Needs Work (2)
// 7 Medium criteria (weight 2): 3 Great (4), 3 OK (3), 1 No Evidence (1)
// 3 Low criteria (weight 1): 2 Great (4), 1 OK (3)
//
// Weighted sum = (2*4*3 + 2*3*3 + 1*2*3) + (3*4*2 + 3*3*2 + 1*1*2) + (2*4*1 + 1*3*1)
//              = (24 + 18 + 6) + (24 + 18 + 2) + (8 + 3)
//              = 48 + 44 + 11 = 103
//
// Total weight = (5*3) + (7*2) + (3*1) = 15 + 14 + 3 = 32
//
// Overall score = 103 / 32 = 3.22
```

### Interpretation Thresholds

```typescript
function getInterpretation(score: number): string {
  if (score >= 3.5) return 'Excellent'; // 87.5%+
  if (score >= 3.0) return 'Good';      // 75-87.4%
  if (score >= 2.5) return 'Fair';      // 62.5-74.9%
  return 'Needs Work';                   // < 62.5%
}
```

### Distribution Visualization

**Horizontal Bar Chart**:
```
⭐ Great (7)         ████████████████░░░░  47%
✓ OK (4)            █████████░░░░░░░░░░░  27%
⚠ Needs Work (3)    ██████░░░░░░░░░░░░░░  20%
? No Evidence (1)   ███░░░░░░░░░░░░░░░░░   6%
```

**Donut Chart** (Optional):
- Green segment: Great (47%)
- Blue segment: OK (27%)
- Orange segment: Needs Work (20%)
- Gray segment: No Evidence (6%)
- Center displays overall score (3.2)

---

## Integration with LandingPage

### Updated Flow

**Current Flow**:
```
HeroSection → HotelFlow → CategoryFlow → CriteriaFlow → Criteria Reviewed
```

**Updated Flow**:
```
HeroSection → HotelFlow → CategoryFlow → CriteriaFlow → Criteria Reviewed
                                                              ↓
                                                        EvaluationFlow → Complete
                                                                              ↓
                                                            [Phase 1: Export/Save]
```

### Implementation

```typescript
export const LandingPage = () => {
  const [showHotelFlow, setShowHotelFlow] = useState(false);
  const [showCategoryFlow, setShowCategoryFlow] = useState(false);
  const [showCriteriaFlow, setShowCriteriaFlow] = useState(false);
  const [showEvaluationFlow, setShowEvaluationFlow] = useState(false); // NEW

  const [confirmedHotel, setConfirmedHotel] = useState<Hotel | null>(null);
  const [confirmedCategory, setConfirmedCategory] = useState<Category | null>(null);
  const [confirmedCriteria, setConfirmedCriteria] = useState<Criterion[] | null>(null);

  const handleCriteriaReviewed = (criteria: Criterion[]) => {
    setConfirmedCriteria(criteria);
    setShowCriteriaFlow(false);
    setShowEvaluationFlow(true); // NEW: Start evaluation flow

    console.log('✅ Criteria Reviewed:', criteria.length, 'criteria');
  };

  const handleEvaluationComplete = () => {
    setShowEvaluationFlow(false);

    console.log('✅ Evaluation Complete');

    // Phase 1: Navigate to export/save
    // Phase 2: Save to user account
    alert(
      'Evaluation complete!\n\n' +
      'Phase 1: Export full report as PDF\n' +
      'Phase 2: Save to your account and track progress over time'
    );
  };

  // Show evaluation flow after criteria review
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

  // ... rest of flow conditions
};
```

---

## Visual Design Guidelines

### Neobrutalism Style Application

**Colors**:
- Great badge: `bg-green-500 border-green-700`
- OK badge: `bg-blue-500 border-blue-700`
- Needs Improvement badge: `bg-orange-500 border-orange-700`
- No Evidence badge: `bg-gray-400 border-gray-600`
- Assessment cards: `bg-white border-3 border-black shadow-[4px_4px_0px_rgba(0,0,0,1)]`
- Performance summary: `bg-white border-4 border-black shadow-[8px_8px_0px_rgba(0,0,0,1)]`
- Quick win cards: `bg-green-50 border-3 border-green-500 shadow-[6px_6px_0px_rgba(34,197,94,0.3)]`
- Long-term cards: `bg-blue-50 border-3 border-blue-500 shadow-[6px_6px_0px_rgba(59,130,246,0.3)]`

**Typography**:
- Overall score: `text-5xl md:text-6xl font-bold`
- Assessment icons: `text-3xl md:text-4xl`
- Recommendation titles: `text-xl md:text-2xl font-bold`
- Problem/action text: `text-base md:text-lg`

**Spacing**:
- Section gaps: `space-y-16`
- Card padding: `p-6 md:p-8`
- Grid gap: `gap-4 md:gap-6`

**Animations**:
- Assessment card hover: Shadow increase, lift
- Modal open: Fade in + scale up
- Progress bar: Linear fill over duration

---

## Testing Strategy (Phase 0)

### Visual Verification Checklist

**Desktop (1920px)**:
- [ ] Loading animation plays for 5 seconds
- [ ] Performance summary displays correctly
- [ ] Overall score calculation is accurate
- [ ] Distribution chart shows correct percentages
- [ ] 3-5 quick wins displayed
- [ ] 3-5 long-term items displayed
- [ ] Evaluation grid shows all assessments
- [ ] Assessment cards clickable
- [ ] Detail modal opens and displays evidence
- [ ] Evidence links are clickable
- [ ] All sections visible without horizontal scroll

**Tablet (768px)**:
- [ ] Grid adjusts to 2 columns
- [ ] Cards remain readable
- [ ] Modal is responsive
- [ ] Touch targets are adequate

**Mobile (375px)**:
- [ ] Single column layout
- [ ] All text readable
- [ ] Buttons tappable
- [ ] Modal is full-screen
- [ ] Evidence cards stack vertically

**User Flow Testing**:
- [ ] Loading animation completes
- [ ] Performance summary calculates correctly
- [ ] Quick wins appear first (before long-term)
- [ ] Click assessment opens modal
- [ ] Modal closes via X, ESC, or backdrop
- [ ] Evidence links open in new tab
- [ ] No console errors during flow

---

## File Structure

```
src/
├── components/
│   └── evaluation/
│       ├── EvaluationLoadingAnimation.tsx       (New)
│       ├── PerformanceSummaryCard.tsx           (New)
│       ├── EvaluationGrid.tsx                   (New)
│       ├── AssessmentCard.tsx                   (New)
│       ├── AssessmentIcon.tsx                   (New)
│       ├── AssessmentDetailModal.tsx            (New)
│       ├── QuickWinsSection.tsx                 (New)
│       ├── LongTermPlanSection.tsx              (New)
│       ├── RecommendationCard.tsx               (New)
│       ├── EvaluationFlow.tsx                   (New - Orchestrator)
│       └── index.ts                              (New - Barrel export)
├── services/
│   ├── evaluationService.ts                     (New)
│   └── recommendationService.ts                 (New)
├── types/
│   └── evaluation.types.ts                      (New)
└── data/
    └── mock/
        └── criteriaEvaluation.json              (New)
```

**Total New Files**: 14
- 10 Components
- 2 Services
- 1 Type definition
- 1 Mock data file

---

## Success Criteria

### Definition of Done

- [ ] All 10 components created and styled
- [ ] evaluationService.ts fetches mock data correctly
- [ ] recommendationService.ts generates quick wins and long-term plan
- [ ] Mock data JSON with 15 assessments (conference-hotel)
- [ ] Evaluation types defined in TypeScript
- [ ] Integration with LandingPage complete
- [ ] Loading animation plays for 5 seconds
- [ ] Performance summary displays with correct calculations
- [ ] Quick wins section shows 3-5 items
- [ ] Long-term plan shows 3-5 items
- [ ] Evaluation grid displays all assessments
- [ ] Assessment detail modal functional
- [ ] Evidence links clickable
- [ ] Mobile responsive (375px - 1920px)
- [ ] No console errors during flow
- [ ] Documentation updated

### User Validation

**Key Questions**:
1. Is the overall performance score clear and helpful?
2. Are the quick wins actionable and achievable?
3. Do long-term recommendations feel strategic?
4. Is the evidence convincing and verifiable?
5. Are the assessment levels easy to understand?
6. Is the 4-level system (⭐✓⚠?) intuitive?

---

## Phase 1 Migration Notes

### Data Source Swap

**Phase 0** (Current):
```typescript
// evaluationService.ts
const mockData = await import('@/data/mock/criteriaEvaluation.json');
return mockData.evaluations.find(e => e.hotelId === hotelId);
```

**Phase 1** (n8n Integration):
```typescript
// evaluationService.ts
const response = await fetch(process.env.VITE_N8N_EVALUATION_WEBHOOK, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ hotelId, categoryId, criteria })
});

// This call may take 2-3 minutes (web search + GPT analysis)
// Implement progress updates via WebSocket or polling
return await response.json();
```

**Progressive Loading**:
- Phase 1 will need real-time progress updates
- Show "Analyzing criterion 5 of 15..." as they complete
- WebSocket or polling mechanism for long-running evaluation

---

## Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| Information overload | High | Prioritize summary first, details on-demand |
| Weighted scoring confusing | Medium | Clear interpretation labels (Excellent/Good/Fair) |
| Quick wins vs long-term unclear | High | Separate sections, clear labeling, visual distinction |
| Evidence links broken (Phase 1) | High | Validate URLs, fallback to cached excerpts |
| Modal performance on mobile | Medium | Lazy load evidence, optimize images |
| Calculation errors in scoring | High | Unit tests for all scoring functions |

---

## Future Enhancements (Post-Phase 0)

### Phase 1 Additions:
- Real-time evaluation with progress updates
- Actual web search and evidence gathering
- AI-generated recommendation copy
- PDF export with full report
- Email report delivery

### Phase 2 Additions:
- Save analysis to user account
- Monthly re-evaluation tracking
- Before/after comparison views
- Competitor benchmarking
- Implementation tracking (mark recommendations as complete)
- Progress charts over time

---

## Dependencies

**Required from SP_002**:
- ✅ Hotel type definition
- ✅ Hotel data structure

**Required from SP_003**:
- ✅ Category type definition
- ✅ Evidence type definition

**Required from SP_004**:
- ✅ Criterion type definition
- ✅ Criteria array

**Required for SP_007+ (Phase 1)**:
- ✅ Evaluation result structure (n8n webhook format)
- ✅ Assessment and recommendation types

---

**Document Status**: Sprint plan complete, ready for implementation
**Next Step**: Begin implementation with parallel agent execution
**Created**: December 18, 2024
**Last Updated**: December 18, 2024
