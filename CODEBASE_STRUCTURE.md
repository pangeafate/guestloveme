# Guestlove.me — Codebase Structure

**Version**: 1.0.0
**Last Updated**: December 18, 2024
**Phase**: Phase 0 - Initial Structure
**Status**: Foundation established, implementation pending

---

## Project Root Structure

```
guestloveme/
├── 00 MIGRATION/                  # Migration documentation
│   ├── GLM_task.md                # Original task description
│   └── GuestLoveMe_VISION.md      # Initial vision draft
│
├── 00_DONOR/                      # Clarioo donor codebase (reference only)
│   ├── src/                       # Clarioo source code
│   ├── 00_PLAN/                   # Clarioo planning docs
│   ├── 00_IMPLEMENTATION/         # Clarioo implementation docs
│   ├── .git_archived/             # Clarioo Git history (DO NOT RESTORE)
│   ├── DOCUMENTATION_REVIEW.md    # Documentation analysis
│   └── README.md                  # Donor documentation
│
├── src/                           # Guestlove.me source code (NEW)
│   └── data/
│       └── mock/                  # Mock data for Phase 0
│           ├── hotelIdentification.json
│           ├── categoryIdentification.json
│           ├── criteriaByCategory.json
│           ├── criteriaEvaluation.json
│           └── README.md
│
├── VISION.md                      # Guestlove.me vision
├── USER_STORIES.md                # Hotel owner personas and journeys
├── FEATURE_LIST.md                # 28 features organized by section
├── ARCHITECTURE.md                # System architecture (mock + future n8n)
├── CODEBASE_STRUCTURE.md          # This file
├── PROJECT_ROADMAP.md             # Sprint planning with donor references
├── PROGRESS.md                    # Development tracking
├── START-UP.md                    # Modified onboarding guide
├── DONOR_MAPPING.md               # Clarioo → Guestlove.me component mapping
├── CLAUDE.md                      # Development guidelines (inherited)
│
├── .git/                          # Fresh Git repository (Guestlove.me)
└── [config files]                 # To be created in sprint implementation
```

---

## Planned Source Structure (Phase 0)

### Full src/ Directory

```
src/
├── components/                    # React components
│   ├── landing/                   # Landing page section
│   │   ├── HeroSection.tsx        # From donor, adapted
│   │   ├── ThreePillarsDisplay.tsx
│   │   ├── AnimatedInputs.tsx     # From donor
│   │   └── ValuePropVisualization.tsx
│   │
│   ├── hotel/                     # Hotel identification section
│   │   ├── HotelConfirmationCard.tsx
│   │   ├── AlternativeHotelsList.tsx
│   │   ├── SearchRetryButton.tsx
│   │   └── HotelLoadingAnimation.tsx
│   │
│   ├── category/                  # Category discovery section
│   │   ├── CategoryDisplayCard.tsx
│   │   ├── EvidenceCardGrid.tsx
│   │   ├── CategoryMismatchMessage.tsx
│   │   └── CategoryLoadingAnimation.tsx
│   │
│   ├── criteria/                  # Criteria management section
│   │   ├── CriteriaAccordion.tsx  # From donor pattern
│   │   ├── CriterionCard.tsx      # From donor
│   │   ├── CriteriaChat.tsx       # From donor pattern
│   │   ├── ImportanceLevelBadge.tsx
│   │   └── PDFExportButton.tsx    # From donor
│   │
│   ├── evaluation/                # Evaluation matrix section
│   │   ├── EvaluationGrid.tsx
│   │   ├── AssessmentCard.tsx
│   │   ├── AssessmentDetailModal.tsx
│   │   ├── EvidenceLinksList.tsx
│   │   ├── PerformanceSummaryCard.tsx
│   │   └── AssessmentIcon.tsx     # ⭐/✓/⚠/?
│   │
│   ├── recommendations/           # Recommendations section
│   │   ├── QuickWinsSection.tsx
│   │   ├── LongTermPlanSection.tsx
│   │   ├── RecommendationCard.tsx
│   │   └── ImpactEffortBadge.tsx
│   │
│   ├── shared/                    # Shared/reusable components
│   │   ├── Button.tsx             # Neobrutalist button
│   │   ├── Card.tsx               # Neobrutalist card
│   │   ├── Modal.tsx              # From donor pattern
│   │   ├── LoadingSpinner.tsx
│   │   ├── ErrorMessage.tsx
│   │   └── Toast.tsx              # From donor
│   │
│   └── ui/                        # Neobrutalism UI library
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       ├── accordion.tsx
│       ├── modal.tsx
│       └── [additional components from neobrutalism.dev]
│
├── hooks/                         # Custom React hooks
│   ├── useHotelIdentification.ts
│   ├── useCategoryIdentification.ts
│   ├── useCriteriaManagement.ts
│   ├── useEvaluationMatrix.ts
│   ├── useRecommendations.ts
│   ├── useMockData.ts             # Phase 0: Mock data loader
│   └── useN8nWebhook.ts           # Phase 1: n8n integration
│
├── services/                      # Business logic layer
│   ├── hotelService.ts            # Hotel identification logic
│   ├── categoryService.ts         # Category identification logic
│   ├── criteriaService.ts         # Criteria management logic
│   ├── evaluationService.ts       # Evaluation logic
│   ├── recommendationService.ts   # Recommendation generation
│   ├── mockDataService.ts         # Phase 0: Mock data access
│   └── n8nService.ts              # Phase 1: n8n webhook calls
│
├── types/                         # TypeScript type definitions
│   ├── hotel.types.ts             # Hotel-related interfaces
│   ├── category.types.ts          # Category-related interfaces
│   ├── criteria.types.ts          # Criteria-related interfaces
│   ├── evaluation.types.ts        # Evaluation-related interfaces
│   ├── recommendation.types.ts    # Recommendation-related interfaces
│   └── common.types.ts            # Shared types
│
├── utils/                         # Utility functions
│   ├── mockDelay.ts               # Simulate API delay
│   ├── formatters.ts              # String/date formatting
│   ├── validators.ts              # Input validation
│   ├── storage.ts                 # localStorage helpers
│   └── constants.ts               # App-wide constants
│
├── data/                          # Static data
│   ├── mock/                      # ✅ Already created
│   │   ├── hotelIdentification.json
│   │   ├── categoryIdentification.json
│   │   ├── criteriaByCategory.json
│   │   ├── criteriaEvaluation.json
│   │   └── README.md
│   │
│   └── categories.ts              # 20+ hotel category definitions
│
├── styles/                        # Global styles
│   ├── globals.css                # Tailwind imports + custom styles
│   └── neobrutalism.css           # Neobrutalism-specific styles
│
├── lib/                           # Library configurations
│   └── utils.ts                   # cn() helper for Tailwind
│
├── App.tsx                        # Main application component
├── main.tsx                       # Entry point
└── vite-env.d.ts                  # Vite type declarations
```

---

## Component Organization Philosophy

### By Feature, Not Type

**Why**: Easier to find related components, better for team collaboration

**Pattern**:
```
components/
├── hotel/           # All hotel-related components
├── category/        # All category-related components
├── criteria/        # All criteria-related components
└── evaluation/      # All evaluation-related components
```

**Not**:
```
components/
├── cards/           # Too generic
├── modals/          # Too generic
└── forms/           # Too generic
```

---

## File Naming Conventions

### Components
- **PascalCase**: `HotelConfirmationCard.tsx`
- **Descriptive**: Name describes purpose clearly
- **Co-located styles**: If needed, `HotelConfirmationCard.module.css`

### Hooks
- **camelCase**: `useHotelIdentification.ts`
- **Prefix "use"**: Required by React
- **Purpose-based**: Name describes what hook does

### Services
- **camelCase**: `hotelService.ts`
- **Suffix "Service"**: Clearly identifies service layer

### Types
- **camelCase**: `hotel.types.ts`
- **Suffix ".types"**: Clearly identifies type definitions

---

## Import Aliases

### Configured in vite.config.ts and tsconfig.json

```typescript
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"],
      "@/components/*": ["./src/components/*"],
      "@/hooks/*": ["./src/hooks/*"],
      "@/services/*": ["./src/services/*"],
      "@/types/*": ["./src/types/*"],
      "@/utils/*": ["./src/utils/*"],
      "@/data/*": ["./src/data/*"]
    }
  }
}
```

### Usage

```typescript
// Instead of: import { HotelCard } from '../../../components/hotel/HotelCard'
import { HotelCard } from '@/components/hotel/HotelCard'

// Instead of: import { Hotel } from '../../types/hotel.types'
import { Hotel } from '@/types/hotel.types'
```

---

## Component Size Guidelines

### Small Components (<100 lines)
- Single responsibility
- Easy to test
- Easy to reuse

### Medium Components (100-300 lines)
- Feature-specific
- May include local state
- Can have multiple child components

### Large Components (>300 lines)
- **Red flag**: Consider splitting
- Exception: Complex forms or wizards
- Should be well-commented

---

## Donor Component Mapping

**See `DONOR_MAPPING.md` for complete high-level mapping**

### Quick Reference: Reusable Donor Components

| Guestlove.me Component | Donor Component | Adaptation Needed |
|------------------------|-----------------|-------------------|
| `AnimatedInputs.tsx` | `AnimatedInputs.tsx` | Minimal (styling only) |
| `HotelLoadingAnimation.tsx` | `ProjectCreationAnimation.tsx` | Rename, adjust copy |
| `CriteriaAccordion.tsx` | `AccordionSection.tsx` | Adapt for hotel criteria |
| `CriterionCard.tsx` | `CriterionCard.tsx` | Minimal adaptation |
| `CriteriaChat.tsx` | `CriterionEditSidebar.tsx` | Adapt chat interface |
| `PDFExportButton.tsx` | `ShareDialog.tsx` | Adapt for criteria export |
| `Modal.tsx` | Modal patterns | Adapt modal system |
| `Toast.tsx` | Toast system | Reuse as-is |
| `Card.tsx` | Card layouts | Add neobrutalism styling |

**Pattern**: Copy donor component → Rename → Adjust styling → Test

---

## Configuration Files

### Essential Config Files (To Be Created)

```
project-root/
├── package.json                   # Dependencies and scripts
├── tsconfig.json                  # TypeScript configuration
├── vite.config.ts                 # Vite build configuration
├── tailwind.config.ts             # Tailwind + Neobrutalism setup
├── postcss.config.js              # PostCSS configuration
├── .eslintrc.cjs                  # ESLint rules
├── .prettierrc                    # Code formatting rules
└── .gitignore                     # Git ignore patterns
```

---

## Dependencies (Planned)

### Core
- `react` ^18.3.0
- `react-dom` ^18.3.0
- `typescript` ^5.5.0
- `vite` ^5.4.0

### UI & Styling
- `tailwindcss` ^3.4.0
- `framer-motion` ^12.0.0 (from donor)
- `lucide-react` ^0.400.0 (icons)

### State & Utilities
- `zustand` ^4.5.0 (if needed for complex state)
- `date-fns` ^3.0.0 (date formatting)

### Development
- `@types/react` ^18.3.0
- `@types/react-dom` ^18.3.0
- `eslint` ^9.0.0
- `prettier` ^3.0.0

---

## Build Output Structure

```
dist/
├── assets/
│   ├── index-[hash].js           # Main JavaScript bundle
│   ├── index-[hash].css          # Main CSS bundle
│   └── [image files]              # Optimized images
├── index.html                     # Entry HTML
└── favicon.ico                    # Favicon
```

---

## Testing Structure (Future)

```
src/
├── __tests__/                     # Test files
│   ├── components/
│   │   ├── hotel/
│   │   │   └── HotelConfirmationCard.test.tsx
│   │   └── ...
│   ├── hooks/
│   │   └── useHotelIdentification.test.ts
│   └── services/
│       └── hotelService.test.ts
│
└── test-utils/                    # Testing utilities
    ├── mockData.ts                # Mock data for tests
    ├── renderWithProviders.tsx    # Test render helpers
    └── setupTests.ts              # Test configuration
```

**Testing Tools** (Phase 1+):
- Vitest (unit tests)
- Testing Library (component tests)
- Playwright (e2e tests)

---

## Environment Variables

### .env Structure (Phase 1)

```
# n8n Webhook URLs
VITE_N8N_HOTEL_IDENTIFICATION_URL=https://...
VITE_N8N_CATEGORY_IDENTIFICATION_URL=https://...
VITE_N8N_CRITERIA_GENERATION_URL=https://...
VITE_N8N_EVALUATION_URL=https://...

# Feature Flags
VITE_ENABLE_AI_INTEGRATION=false  # Phase 0: false, Phase 1: true
VITE_ENABLE_PDF_EXPORT=true
VITE_ENABLE_CHAT_INTERFACE=true

# Analytics (Phase 2)
VITE_ANALYTICS_ID=G-XXXXXXXXXX
```

---

## Code Style Guidelines

### TypeScript
- Use `interface` for objects, `type` for unions/primitives
- Export types from their own files
- Use strict mode (`strict: true` in tsconfig)

### React
- Functional components only (no class components)
- Hooks for state management
- Props interfaces defined per component

### Styling
- Tailwind utilities first
- Custom CSS only when necessary
- Neobrutalism patterns consistent

### Naming
- Components: PascalCase
- Hooks: camelCase with "use" prefix
- Services: camelCase with "Service" suffix
- Types: PascalCase (e.g., `Hotel`, `Category`)

---

## Git Workflow

### Branch Strategy
- `main` - Production-ready code
- `develop` - Integration branch
- `feature/SP_XXX-description` - Feature branches

### Commit Messages
```
feat(hotel): add hotel confirmation card component
fix(criteria): correct importance level display bug
docs(architecture): update Phase 1 webhook details
style(neobrutalism): apply consistent border widths
```

**Format**: `type(scope): description`

**Types**: feat, fix, docs, style, refactor, test, chore

---

## Documentation Standards

### Component Documentation

```typescript
/**
 * HotelConfirmationCard displays identified hotel information
 * for user confirmation before analysis proceeds.
 *
 * @component
 * @param {Hotel} hotel - Hotel data from identification
 * @param {Function} onConfirm - Callback when user confirms
 * @param {Function} onRetry - Callback when user wants to retry
 *
 * @example
 * <HotelConfirmationCard
 *   hotel={hotelData}
 *   onConfirm={handleConfirm}
 *   onRetry={handleRetry}
 * />
 */
```

### Service Documentation

```typescript
/**
 * Identifies hotel based on name and city input.
 *
 * Phase 0: Loads from mock JSON with simulated delay
 * Phase 1: Calls n8n webhook for AI identification
 *
 * @param {string} hotelName - Hotel name from user input
 * @param {string} city - City from user input
 * @returns {Promise<Hotel>} Identified hotel data
 * @throws {Error} If hotel cannot be identified
 */
async function identifyHotel(hotelName: string, city: string): Promise<Hotel>
```

---

## Migration Plan: Mock to Real Data

### Step-by-Step Transition

**1. Update Service Layer** (no component changes)
```typescript
// Before (Phase 0)
import mockData from '@/data/mock/hotelIdentification.json'
const hotel = mockData.hotel

// After (Phase 1)
const response = await fetch(n8nWebhookURL)
const hotel = await response.json()
```

**2. Add Loading States** (minor component updates)
```typescript
// Add realistic loading times
if (loading) return <LoadingAnimation estimatedTime="30 seconds" />
```

**3. Add Error Handling** (new error components)
```typescript
if (error) return <ErrorMessage message={error} onRetry={retry} />
```

**4. Update Tests** (test real API calls)
```typescript
// Mock fetch instead of importing JSON
vi.mock('fetch', () => ({ ... }))
```

---

## Performance Monitoring

### Key Metrics to Track (Phase 1+)

1. **Bundle Size**: Target <500KB initial load
2. **Time to Interactive**: Target <3 seconds
3. **Largest Contentful Paint**: Target <2.5 seconds
4. **API Response Times**: Track webhook latency

**Tools**: Lighthouse, Web Vitals, Vercel Analytics

---

## Accessibility Standards

### Required Compliance
- WCAG 2.1 Level AA
- Keyboard navigation support
- Screen reader compatibility
- Sufficient color contrast (4.5:1 for text)

### Neobrutalism Accessibility
- High contrast by default ✅
- Bold borders aid visibility ✅
- Clear focus states required ⚠️
- Test with actual screen readers ⚠️

---

**Document Status**: Complete codebase structure documentation
**Next Documents**: PROJECT_ROADMAP.md, PROGRESS.md
**Dependencies**: ARCHITECTURE.md completed
**Implementation Status**: Foundation documented, awaiting sprint execution
