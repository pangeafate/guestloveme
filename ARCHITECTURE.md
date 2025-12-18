# Guestlove.me — System Architecture

**Version**: 1.0.0
**Last Updated**: December 18, 2024
**Current Phase**: Phase 0 - Mock Data Architecture
**Status**: Initial architecture design

---

## Executive Summary

Guestlove.me is architected in phases to enable rapid prototyping (Phase 0) followed by AI integration (Phase 1) without major refactoring. The mock data architecture mirrors the future n8n webhook structure exactly, making the transition seamless.

**Key Principle**: Build the frontend first with mock data, swap data source later.

---

## Architecture Phases

### Phase 0: Mock Data Frontend (Current)
**Duration**: 4-6 weeks
**Goal**: Build complete UI/UX with mock AI responses

**Stack**:
- Frontend: React 18+ with TypeScript
- Styling: Tailwind CSS + Neobrutalism components
- Animations: Framer Motion
- Data: JSON files in `src/data/mock/`
- State: React Context or Zustand
- No backend required

### Phase 1: n8n AI Integration (Future)
**Duration**: 6-8 weeks
**Goal**: Replace mock data with real AI analysis

**Stack**:
- Frontend: Same (minimal changes)
- AI: n8n workflows with GPT-4 + Perplexity
- Data: Webhook responses (same structure as mock JSON)
- Persistence: localStorage (no database yet)

### Phase 2: Backend & Scale (Future)
**Duration**: Ongoing
**Goal**: Add authentication, persistence, features

**Stack**:
- Backend: Node.js or Python API
- Database: PostgreSQL or Supabase
- Auth: Clerk or Auth0
- Deployment: Vercel or AWS

---

## Phase 0: Mock Data Architecture

### High-Level Data Flow

```
User Input
    ↓
[Frontend Component]
    ↓
Import Mock JSON
    ↓
Simulate AI Delay (2-3 seconds)
    ↓
Display Results
```

**No API calls, no network requests** - Everything happens client-side.

---

### Mock Data Structure

#### Location: `src/data/mock/`

**Files**:
1. `hotelIdentification.json` - Hotel search results
2. `categoryIdentification.json` - Category with evidence
3. `criteriaByCategory.json` - Category-specific criteria
4. `criteriaEvaluation.json` - Assessment matrix
5. `README.md` - Mock data documentation

---

### File 1: hotelIdentification.json

**Purpose**: Simulates AI hotel search result

**Structure**:
```json
{
  "success": true,
  "hotel": {
    "fullName": "Hotel Full Name",
    "shortName": "Hotel Short Name",
    "website": "https://...",
    "address": {
      "street": "...",
      "city": "...",
      "state": "...",
      "zip": "...",
      "country": "...",
      "formatted": "Full address string"
    },
    "contact": {
      "phone": "+1...",
      "email": "..."
    },
    "coordinates": {
      "latitude": 40.123,
      "longitude": -73.456
    },
    "images": ["url1", "url2", "url3"],
    "rating": {
      "stars": 4.5,
      "reviewCount": 2847,
      "sources": ["Google", "TripAdvisor", "Booking.com"]
    },
    "metadata": {
      "foundAt": "2024-12-18T14:30:00Z",
      "confidence": 0.98,
      "sources": ["Google Places", "Hotel website", "TripAdvisor"]
    }
  },
  "alternatives": [
    {
      "name": "Similar Hotel Name",
      "address": "Different address",
      "confidence": 0.45
    }
  ]
}
```

**Usage**:
```typescript
import hotelData from '@/data/mock/hotelIdentification.json'

// Simulate API delay
await new Promise(resolve => setTimeout(resolve, 2000))

// Use data
const { hotel } = hotelData
setHotelInfo(hotel)
```

---

### File 2: categoryIdentification.json

**Purpose**: Simulates AI category classification with evidence

**Structure**:
```json
{
  "success": true,
  "identifiedCategory": {
    "id": "conference-hotel",
    "name": "Conference Hotel",
    "description": "Hotels specializing in business events...",
    "confidence": 0.92,
    "reasoning": "Based on online presence analysis..."
  },
  "evidence": [
    {
      "source": "TripAdvisor",
      "url": "https://...",
      "excerpt": "Quote from source",
      "relevance": 0.95,
      "date": "2024-12-15"
    }
  ],
  "alternativeCategories": [
    {
      "id": "business-hotel",
      "name": "Business Hotel",
      "confidence": 0.76,
      "reason": "Strong business traveler focus but..."
    }
  ],
  "metadata": {
    "analysisDate": "2024-12-18T14:35:00Z",
    "sourcesAnalyzed": 12,
    "confidenceThreshold": 0.85
  }
}
```

**Key Features**:
- 3-5 evidence links with excerpts
- Confidence scoring
- Alternative categories
- Empathetic disclaimer text

---

### File 3: criteriaByCategory.json

**Purpose**: Simulates AI-generated category-specific criteria

**Structure**:
```json
{
  "success": true,
  "category": {
    "id": "conference-hotel",
    "name": "Conference Hotel"
  },
  "criteria": [
    {
      "id": "conf-001",
      "name": "Multiple Meeting Rooms",
      "description": "Availability of multiple conference...",
      "importance": "high",
      "importanceScore": 9,
      "category": "facilities",
      "reasoning": "Essential for conference hotels..."
    }
  ],
  "metadata": {
    "totalCriteria": 15,
    "importanceDistribution": {
      "high": 5,
      "medium": 6,
      "low": 4
    },
    "categoryBreakdown": {
      "facilities": 7,
      "services": 2,
      "technology": 2
    },
    "generatedAt": "2024-12-18T14:40:00Z",
    "editable": true
  }
}
```

**Criteria Categories**:
- Facilities (conference rooms, parking, etc.)
- Services (catering, event planning, etc.)
- Technology (WiFi, AV equipment, etc.)
- Location (transportation access, etc.)
- Accommodations (guest rooms, etc.)
- Amenities (fitness, dining, etc.)

---

### File 4: criteriaEvaluation.json

**Purpose**: Simulates AI evaluation of hotel against criteria

**Structure**:
```json
{
  "success": true,
  "hotel": {
    "id": "grand-palace-hotel-ny",
    "name": "The Grand Palace Hotel",
    "category": "conference-hotel"
  },
  "evaluationSummary": {
    "totalCriteria": 15,
    "evaluationDate": "2024-12-18T14:45:00Z",
    "overallScore": 3.4,
    "distribution": {
      "great": 7,
      "ok": 4,
      "needsImprovement": 3,
      "noEvidence": 1
    }
  },
  "evaluations": [
    {
      "criterionId": "conf-001",
      "criterionName": "Multiple Meeting Rooms",
      "importance": "high",
      "assessment": "great",
      "icon": "⭐",
      "score": 4,
      "evidence": {
        "summary": "Hotel website clearly advertises 15 meeting rooms",
        "sources": [
          {
            "url": "https://...",
            "excerpt": "15 flexible meeting spaces",
            "confidence": 0.98
          }
        ],
        "synthesis": "Excellent variety of meeting spaces..."
      }
    }
  ],
  "recommendations": {
    "quickWins": [
      {
        "criterion": "High-Speed Internet",
        "action": "Add internet speed specs to homepage",
        "impact": "high",
        "effort": "low"
      }
    ],
    "longerTermImprovements": [
      {
        "criterion": "Hybrid Event Capabilities",
        "action": "Create dedicated hybrid events page",
        "impact": "high",
        "effort": "medium"
      }
    ]
  }
}
```

**Assessment Levels**:
- ⭐ Great (score: 4): Excellently addressed online
- ✓ OK (score: 3): Present but could improve
- ⚠ Needs Improvement (score: 2): Weak or unclear
- ? No Evidence (score: 1): Not mentioned online

---

## Frontend Architecture

### Component Hierarchy

```
App
├── LandingPage (Section 1)
│   ├── HeroSection (donor)
│   ├── ThreePillarsDisplay
│   ├── AnimatedInputs (donor)
│   └── ValuePropVisualization (donor)
│
├── HotelIdentificationFlow (Section 2)
│   ├── HotelConfirmationCard
│   ├── AlternativeHotelsList
│   └── SearchRetryButton
│
├── CategoryDiscoveryFlow (Section 3)
│   ├── LoadingAnimation (donor)
│   ├── CategoryDisplayCard
│   ├── EvidenceCardGrid
│   └── CategoryMismatchMessage
│
├── CriteriaManagementFlow (Section 4)
│   ├── CriteriaAccordion (donor pattern)
│   ├── CriterionCard (donor)
│   ├── CriteriaChat (donor pattern)
│   └── PDFExportButton (donor)
│
├── EvaluationMatrixFlow (Section 5)
│   ├── PerformanceSummaryCard
│   ├── EvaluationGrid
│   ├── AssessmentDetailModal
│   └── EvidenceLinksList
│
└── RecommendationsFlow (Section 6)
    ├── QuickWinsSection
    ├── LongTermPlanSection
    └── ImpactEffortMatrix
```

---

### Data Flow Pattern

#### Example: Hotel Identification

**Component**: `HotelIdentificationFlow.tsx`

```typescript
import { useState } from 'react'
import hotelData from '@/data/mock/hotelIdentification.json'

function HotelIdentificationFlow({ hotelName, city }) {
  const [loading, setLoading] = useState(false)
  const [hotel, setHotel] = useState(null)

  async function identifyHotel() {
    setLoading(true)

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Load mock data
    const { hotel } = hotelData
    setHotel(hotel)

    setLoading(false)
  }

  if (loading) return <LoadingAnimation />
  if (!hotel) return <InputForm onSubmit={identifyHotel} />

  return <HotelConfirmationCard hotel={hotel} />
}
```

**Phase 1 Migration** (same component, swap data source):

```typescript
async function identifyHotel() {
  setLoading(true)

  // Replace mock with n8n webhook
  const response = await fetch(n8nWebhookURL, {
    method: 'POST',
    body: JSON.stringify({ hotelName, city })
  })

  const { hotel } = await response.json()
  setHotel(hotel)

  setLoading(false)
}
```

**No other changes needed** - UI stays the same!

---

### State Management

#### Phase 0: React Context

**Simple state for Phase 0**:

```typescript
interface AppState {
  hotel: Hotel | null
  category: Category | null
  criteria: Criterion[]
  evaluations: Evaluation[]
  currentStep: number
}

const AppContext = createContext<AppState>(initialState)
```

**Benefits**:
- Simple for prototype
- No additional libraries
- Easy to understand

#### Phase 1: Consider Zustand or Redux

**If state complexity grows**:
- User authentication
- Multiple projects
- Undo/redo functionality
- Real-time updates

---

### Styling Architecture

#### Neobrutalism Design System

**Tailwind Configuration** (`tailwind.config.ts`):

```typescript
{
  theme: {
    extend: {
      colors: {
        'neobrutalist-yellow': '#FFEB00',
        'neobrutalist-pink': '#FF6EC7',
        'neobrutalist-blue': '#00B8FF',
        'neobrutalist-black': '#000000'
      },
      boxShadow: {
        'neobrutalist': '8px 8px 0px rgba(0, 0, 0, 1)',
        'neobrutalist-sm': '4px 4px 0px rgba(0, 0, 0, 1)'
      },
      borderWidth: {
        '3': '3px',
        '4': '4px'
      }
    }
  }
}
```

**Component Pattern**:
```typescript
<div className="border-4 border-black shadow-neobrutalist bg-white p-6">
  <h2 className="text-2xl font-bold">Hotel Name</h2>
</div>
```

**Reuse Donor Components**:
- AnimatedInputs - Already has neobrutalism-compatible styling
- AccordionSection - Adaptable with className overrides
- Modal patterns - Can be styled with brutalist borders

---

## Phase 1: n8n AI Integration Architecture

### Webhook Endpoints (Planned)

#### 1. Hotel Identification
**Endpoint**: `/webhook/hotel-identification`
**Timeout**: 60 seconds
**Model**: GPT-4

**Request**:
```json
{
  "hotelName": "Grand Palace Hotel",
  "city": "New York",
  "userId": "uuid",
  "sessionId": "uuid"
}
```

**Response**: Same structure as `hotelIdentification.json`

---

#### 2. Category Identification
**Endpoint**: `/webhook/category-identification`
**Timeout**: 120 seconds
**Model**: GPT-4 + Perplexity

**Request**:
```json
{
  "hotelId": "grand-palace-hotel-ny",
  "hotelName": "Grand Palace Hotel",
  "website": "https://...",
  "userId": "uuid"
}
```

**Response**: Same structure as `categoryIdentification.json`

---

#### 3. Criteria Generation
**Endpoint**: `/webhook/criteria-generation`
**Timeout**: 90 seconds
**Model**: GPT-4

**Request**:
```json
{
  "category": "conference-hotel",
  "hotelSize": "medium",
  "pricePoint": "upscale",
  "userId": "uuid"
}
```

**Response**: Same structure as `criteriaByCategory.json`

---

#### 4. Criteria Evaluation
**Endpoint**: `/webhook/criteria-evaluation`
**Timeout**: 180 seconds (3 minutes)
**Model**: GPT-4 + Web Search

**Request**:
```json
{
  "hotelId": "grand-palace-hotel-ny",
  "hotelName": "Grand Palace Hotel",
  "website": "https://...",
  "criteria": [...],
  "userId": "uuid"
}
```

**Response**: Same structure as `criteriaEvaluation.json`

---

### Progressive Loading Pattern

**Challenge**: Some webhooks take 1-3 minutes

**Solution**: Progressive updates

```typescript
async function evaluateCriteria() {
  setLoadingState('searching')

  // Start webhook
  const evaluationPromise = fetch(webhookURL, {...})

  // Show progress updates
  const interval = setInterval(() => {
    setProgress(prev => Math.min(prev + 10, 90))
  }, 5000)

  // Wait for results
  const results = await evaluationPromise
  clearInterval(interval)
  setProgress(100)

  // Display results
  setEvaluations(results.evaluations)
}
```

**UI Pattern**: Reuse donor's two-stage comparison loading pattern

---

### Error Handling

#### Network Errors
```typescript
try {
  const response = await fetch(webhookURL)
  if (!response.ok) throw new Error('Analysis failed')
} catch (error) {
  showErrorToast('Unable to analyze hotel. Please try again.')
  logError(error) // Phase 1+: Send to monitoring
}
```

#### Timeout Handling
```typescript
const controller = new AbortController()
const timeoutId = setTimeout(() => controller.abort(), 180000)

try {
  const response = await fetch(webhookURL, {
    signal: controller.signal
  })
} catch (error) {
  if (error.name === 'AbortError') {
    showErrorMessage('Analysis is taking longer than expected')
  }
} finally {
  clearTimeout(timeoutId)
}
```

---

## Data Persistence (Phase 1+)

### localStorage Strategy

**Phase 1**: Use localStorage for persistence (no backend database)

**Storage Keys**:
```typescript
// User tracking
'guestloveme_user_id': string (UUID)
'guestloveme_session_id': string (UUID, sessionStorage)

// Analysis data
'guestloveme_hotel_{hotelId}': Hotel
'guestloveme_category_{hotelId}': Category
'guestloveme_criteria_{hotelId}': Criterion[]
'guestloveme_evaluation_{hotelId}': Evaluation[]

// User preferences
'guestloveme_last_search': { hotelName, city, timestamp }
'guestloveme_visited_hotels': string[] (hotelIds)
```

**Benefits**:
- No backend required
- Fast local access
- Works offline
- Free (no database costs)

**Limitations**:
- No cross-device sync
- Storage limits (~5-10MB)
- User can clear data

---

## Security Considerations

### Phase 0 (Mock Data)
- No security concerns (all client-side)
- No API keys exposed
- No user data collected

### Phase 1 (n8n Integration)
- **API Key Protection**: n8n webhooks are public but rate-limited
- **User Tracking**: UUID-based, anonymous
- **No PII**: Don't collect emails/names until Phase 2
- **CORS**: Configure n8n webhooks to accept requests from domain

### Phase 2 (Backend)
- Authentication required
- Email verification
- Password hashing
- GDPR compliance (if EU users)

---

## Performance Optimization

### Phase 0 Optimizations
- **Code splitting**: Lazy load routes with React.lazy()
- **Image optimization**: Use WebP format, lazy loading
- **Bundle size**: Tree-shake unused Tailwind classes
- **Animation performance**: Use CSS transforms (GPU-accelerated)

### Phase 1 Optimizations
- **Request caching**: Cache n8n responses in localStorage
- **Debounce inputs**: Prevent unnecessary API calls
- **Optimistic updates**: Show loading states immediately
- **Retry logic**: Automatic retry on failure (with backoff)

---

## Deployment Architecture

### Phase 0: Static Hosting
**Platform**: Vercel, Netlify, or GitHub Pages
**Build**: `npm run build` → Static files
**CDN**: Automatic via platform
**Cost**: Free tier sufficient

### Phase 1: Same + Webhooks
**Frontend**: Same static hosting
**n8n**: Self-hosted or n8n Cloud
**Cost**: $20-50/month (n8n Cloud)

### Phase 2: Full Stack
**Frontend**: Vercel/Netlify
**Backend**: Railway, Render, or AWS Lambda
**Database**: Supabase or PostgreSQL
**Cost**: $50-200/month

---

## Monitoring & Analytics (Future)

### Phase 1: Basic Analytics
- User flow completion rates
- Average session duration
- Most common hotel categories
- Quick wins implementation tracking

**Tools**: Google Analytics 4, Posthog

### Phase 2: Advanced Monitoring
- API error rates and latency
- User retention metrics
- A/B testing framework
- Feature usage heatmaps

**Tools**: Sentry (errors), Mixpanel (product analytics)

---

## Technical Debt Prevention

### Best Practices from Clarioo Donor

**Lessons Learned** (from donor documentation review):
1. ✅ Keep documentation in sync with code
2. ✅ Update version numbers consistently
3. ✅ Document architecture changes immediately
4. ✅ Maintain clear separation of concerns
5. ✅ Don't let mock services linger (mark deprecated)

**Applied to Guestlove.me**:
- Mock data clearly separated in `src/data/mock/`
- JSON structures match future API exactly
- Easy migration path documented
- No "temporary" hacks

---

## Migration Checklist (Phase 0 → Phase 1)

### Pre-Migration
- [ ] All Phase 0 features complete and tested
- [ ] Mock data structures validated with users
- [ ] n8n workflows designed and tested separately

### Migration Steps
1. [ ] Set up n8n instance (cloud or self-hosted)
2. [ ] Create 4 webhook workflows
3. [ ] Test webhooks with Postman/curl
4. [ ] Update service layer to call webhooks
5. [ ] Add loading states and error handling
6. [ ] Implement localStorage caching
7. [ ] Test end-to-end with real AI
8. [ ] Deploy to production

### Post-Migration
- [ ] Monitor webhook performance
- [ ] Gather user feedback on AI quality
- [ ] Optimize slow webhooks
- [ ] Plan Phase 2 features

---

**Document Status**: Complete architecture design for Phase 0-1
**Next Documents**: CODEBASE_STRUCTURE.md, PROJECT_ROADMAP.md
**Dependencies**: VISION.md, FEATURE_LIST.md completed
