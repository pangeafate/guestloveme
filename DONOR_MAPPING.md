# Guestlove.me — Donor Component Mapping

**Version**: 1.0.0
**Last Updated**: December 18, 2024
**Donor Codebase**: Clarioo (Vendor Vetting Platform)
**Target Codebase**: Guestlove.me (Hotel Online Presence Analysis)

---

## Overview

This document provides a high-level mapping between Clarioo donor components and Guestlove.me target components. The goal is to maximize code reuse while adapting to the new domain (hotel analysis vs. vendor vetting).

### Donor Codebase Location

All Clarioo code is archived in `/00_DONOR/` and is **read-only**. Never modify files in this directory.

**Structure**:
```
00_DONOR/
├── src/                          # Clarioo source code
│   ├── components/               # React components
│   ├── hooks/                    # Custom hooks
│   ├── services/                 # Business logic
│   └── ...
├── 00_PLAN/                      # Clarioo planning docs
├── 00_IMPLEMENTATION/            # Clarioo implementation docs
│   ├── GL-RDD.md                # README-Driven Development
│   ├── GL-TDD.md                # Test-Driven Development
│   ├── GL-ERROR-LOGGING.md      # Error handling standards
│   └── SPRINTS/                 # Sprint history
└── .git_archived/                # Archived Git (DO NOT RESTORE)
```

---

## Mapping Strategy

### Three Levels of Adaptation

**1. Low Adaptation (Styling/Content Only)**
- Copy component directly to Guestlove.me
- Change styling to neobrutalism (borders, shadows, colors)
- Update text content (e.g., "vendor" → "hotel")
- Keep logic intact
- **Estimated Time**: 15-30 minutes per component

**2. Medium Adaptation (Logic Changes)**
- Copy component structure
- Modify state management for new domain
- Adapt hook integrations
- Update data models (Vendor → Hotel, Criterion → Category-specific Criterion)
- **Estimated Time**: 1-3 hours per component

**3. High Adaptation (Architectural Reference Only)**
- Study donor patterns (not direct copy)
- Implement similar architecture with different specifics
- Reference hooks, service patterns, error handling
- Build from scratch with lessons learned
- **Estimated Time**: 4-8 hours per feature

---

## Core Component Mapping

### Landing & Hero Section (SP_001)

| Donor Component | Target Component | Adaptation Level | Notes |
|----------------|------------------|------------------|-------|
| `HeroSection.tsx` | `HeroSection.tsx` | **Low** | Change title ("AI-powered vendor vetting" → "Know where your hotel stands online"), update subtitle, keep animation |
| `AnimatedInputs.tsx` | `AnimatedInputs.tsx` | **Low** | Change labels ("Company name" → "Hotel name", "Industry" → "City"), keep animation logic |
| `CardCarousel.tsx` | `ThreePillarsDisplay.tsx` | **Medium** | Adapt for 3 static cards (Visibility, Value Prop, Value for Money), remove carousel if not needed |
| Button components | Button components | **Low** | Adapt styling to neobrutalism (bold borders, brutalist shadows) |

**Deliverables**: Landing page with hotel input and three pillars display

---

### Hotel Identification (SP_002)

| Donor Component | Target Component | Adaptation Level | Notes |
|----------------|------------------|------------------|-------|
| Modal patterns | `HotelConfirmationCard.tsx` | **Medium** | Adapt modal structure for hotel confirmation, add alternative hotels list, retry flow |
| Card layouts | `AlternativeHotelsList.tsx` | **Low** | Use card structure for displaying 2-3 alternative hotels |
| Button components | `SearchRetryButton.tsx` | **Low** | Style to neobrutalism, keep button logic |
| `ProjectCreationAnimation.tsx` | `HotelLoadingAnimation.tsx` | **Low** | Rename, adjust copy ("Creating project" → "Identifying hotel"), keep animation |
| Loading animations | Loading states | **Low** | Reuse spinner/skeleton patterns |

**Deliverables**: Hotel search, confirmation, retry flow

---

### Category Discovery (SP_003)

| Donor Component | Target Component | Adaptation Level | Notes |
|----------------|------------------|------------------|-------|
| `ProjectCreationAnimation.tsx` | `CategoryLoadingAnimation.tsx` | **Low** | Adjust copy ("Analyzing" → "Identifying category"), 3-second duration |
| Card layouts | `CategoryDisplayCard.tsx` | **Low** | Display identified category with confidence level |
| Card layouts | `EvidenceCardGrid.tsx` | **Medium** | Grid of 3-5 evidence cards with source, URL, excerpt |
| Card layouts | `CategoryMismatchMessage.tsx` | **Low** | Empathetic message for category mismatch |
| Link components | `EvidenceLinkCard.tsx` | **Low** | Clickable evidence source with excerpt preview |

**Deliverables**: Category identification with evidence display

---

### Criteria Management (SP_004)

| Donor Component | Target Component | Adaptation Level | Notes |
|----------------|------------------|------------------|-------|
| `AccordionSection.tsx` | `CriteriaAccordion.tsx` | **Low** | Reuse accordion logic, organize 15-20 criteria by importance |
| `CriterionCard.tsx` | `CriterionCard.tsx` | **Low** | Direct reuse with neobrutalism styling, display criterion name/description/importance |
| `SignalAntenna.tsx` | `ImportanceLevelBadge.tsx` | **Low** | Adapt visual indicator for importance levels (High/Medium/Low) |
| `ShareDialog.tsx` | `PDFExportButton.tsx` | **Medium** | Adapt share dialog to PDF export flow, may be placeholder in Phase 0 |
| Toast notifications | Toast components | **Low** | Reuse toast system for success/error messages |

**Deliverables**: Criteria display with accordion, importance levels, PDF export

---

### Criteria Chat (SP_005)

| Donor Component | Target Component | Adaptation Level | Notes |
|----------------|------------------|------------------|-------|
| `CriterionEditSidebar.tsx` | `CriteriaChat.tsx` | **Medium** | Adapt sidebar to chat interface pattern, show mock interactions in Phase 0 |
| Chat message bubbles | `ChatMessage.tsx` | **Low** | Reuse message bubble design (if exists in donor) |
| Input field patterns | `ChatInput.tsx` | **Low** | Reuse input styling with neobrutalism |
| `useCriteriaChat.ts` hook | `useCriteriaChat.ts` hook | **High** | Reference architecture only, Phase 0 shows mock behavior |

**Deliverables**: Chat interface showing example interactions (non-functional in Phase 0)

**Note**: Phase 0 chat is for demonstration only. Phase 1 will implement real NLP via n8n.

---

### Evaluation Matrix (SP_006)

| Donor Component | Target Component | Adaptation Level | Notes |
|----------------|------------------|------------------|-------|
| `VerticalBarChart.tsx` | Performance visualization | **Medium** | May adapt for performance summary visualization |
| Card layouts | `EvaluationGrid.tsx` | **Medium** | Grid layout for 15 assessments with icons |
| Card layouts | `AssessmentCard.tsx` | **Low** | Individual assessment with icon, name, level |
| Modal patterns | `AssessmentDetailModal.tsx` | **Medium** | Modal for detailed evidence and recommendations per criterion |
| Badge components | `AssessmentIcon.tsx` | **Low** | Visual icons for ⭐/✓/⚠/? assessment levels |
| Card layouts | `PerformanceSummaryCard.tsx` | **Low** | Overall performance score with visual summary |
| Section layouts | `QuickWinsSection.tsx` | **Low** | List 3-5 quick win recommendations |
| Section layouts | `LongTermPlanSection.tsx` | **Low** | List 3-5 long-term recommendations |
| Card layouts | `RecommendationCard.tsx` | **Low** | Individual recommendation with impact/effort |

**Deliverables**: Complete evaluation matrix with evidence, recommendations

---

## Shared/Reusable Components

### UI Components (Use Throughout)

| Donor Component | Target Component | Adaptation Level | Notes |
|----------------|------------------|------------------|-------|
| `Button.tsx` | `Button.tsx` | **Low** | Neobrutalism styling: 2-4px borders, 8px shadows, blocky |
| `Card.tsx` | `Card.tsx` | **Low** | Neobrutalism card with bold borders and brutalist shadow |
| `Modal.tsx` | `Modal.tsx` | **Low** | Reuse modal system, apply neobrutalism styling |
| `Toast.tsx` | `Toast.tsx` | **Low** | Direct reuse with styling update |
| `LoadingSpinner.tsx` | `LoadingSpinner.tsx` | **Low** | Reuse spinner with neobrutalism colors |
| `ErrorMessage.tsx` | `ErrorMessage.tsx` | **Low** | Reuse error display with updated styling |
| Input components | Input components | **Low** | Neobrutalism inputs: bold borders, no rounded corners |
| Accordion patterns | Accordion components | **Low** | Reuse accordion logic throughout |

---

## Services & Hooks

### Service Layer (Phase 0 and Phase 1)

| Donor Service | Target Service | Adaptation Level | Notes |
|--------------|---------------|------------------|-------|
| `n8nService.ts` | `n8nService.ts` | **High** | Reference webhook calling patterns, timeout handling (Phase 1 only) |
| API calling patterns | `hotelService.ts` | **High** | Reference error handling, loading states, timeout logic |
| API calling patterns | `categoryService.ts` | **High** | Reference evidence gathering patterns |
| API calling patterns | `criteriaService.ts` | **High** | Reference dynamic criteria loading |
| API calling patterns | `evaluationService.ts` | **High** | Reference multi-step evaluation patterns |
| localStorage patterns | `storage.ts` utility | **Low** | Reuse localStorage caching strategies directly |

**Phase 0 Note**: Mock services load from JSON files. Service layer structure should match Phase 1 so migration is seamless (just swap data source).

---

### Custom Hooks

| Donor Hook | Target Hook | Adaptation Level | Notes |
|-----------|------------|------------------|-------|
| Webhook hooks | `useHotelIdentification.ts` | **High** | Reference patterns for async operations, error handling |
| Webhook hooks | `useCategoryIdentification.ts` | **High** | Reference loading states, retry logic |
| State management hooks | `useCriteriaManagement.ts` | **High** | Reference CRUD operations for criteria |
| State management hooks | `useEvaluationMatrix.ts` | **High** | Reference complex state for 15 assessments |
| `useCriteriaChat.ts` | `useCriteriaChat.ts` | **High** | Reference chat action handling (create/update/delete) |
| localStorage hooks | `useMockData.ts` | **Low** | Reuse caching patterns (Phase 0: read JSON, Phase 1: cache webhooks) |

---

## Architectural Patterns to Reference

### 1. n8n Webhook Integration (Phase 1)

**Donor Reference**: `00_DONOR/00_IMPLEMENTATION/GL-N8N-INTEGRATION.md`

**Pattern**:
- Webhook URL stored in environment variables
- POST requests with JSON body
- Timeout handling (60s, 120s, 180s for different endpoints)
- Error handling with retry logic
- Response validation against expected structure

**Apply to Guestlove.me**:
- 4 n8n webhooks: hotel ID, category ID, criteria generation, evaluation
- Same timeout and error handling patterns
- Progressive loading for long operations (3-minute evaluation)

---

### 2. localStorage Caching Strategy

**Donor Reference**: Various components using localStorage

**Pattern**:
- Store API responses in localStorage by unique key
- Check cache before making new API calls
- Implement cache expiration (7 days)
- Clear old data to respect 5MB limit

**Apply to Guestlove.me**:
- Cache all 4 webhook responses in Phase 1
- Enable "return to analysis" functionality
- Key format: `guestloveme_${hotelId}_${responseType}`

---

### 3. Component Organization by Feature

**Donor Reference**: `00_DONOR/src/components/`

**Pattern**:
- Organize by feature (vendor/, comparison/), not by type (cards/, modals/)
- Co-locate related components
- Use index.ts for clean imports

**Apply to Guestlove.me**:
- Organize by: landing/, hotel/, category/, criteria/, evaluation/, recommendations/
- Each folder has its own sub-components
- Shared components in shared/ folder

---

### 4. Error Handling & Logging

**Donor Reference**: `00_DONOR/00_IMPLEMENTATION/GL-ERROR-LOGGING.md`

**Pattern**:
- Consistent error types (ValidationError, APIError, NetworkError)
- User-friendly error messages
- Detailed logging for debugging
- Graceful fallbacks

**Apply to Guestlove.me**:
- Same error handling standards
- Hotel-specific error messages ("Unable to identify hotel. Please check spelling.")
- Log n8n webhook failures with request/response details

---

### 5. Progressive Loading States

**Donor Reference**: Multi-step processes in donor

**Pattern**:
- Show estimated time for long operations
- Progress indicators (Step 1 of 3)
- Cancellable operations where applicable
- Skeleton loaders for content

**Apply to Guestlove.me**:
- 2-second hotel identification (mock in Phase 0)
- 3-second category analysis (mock in Phase 0)
- 3-minute full evaluation (Phase 1: show progress, estimated time remaining)

---

### 6. Test-Driven Development

**Donor Reference**: `00_DONOR/00_IMPLEMENTATION/GL-TDD.md`

**Pattern**:
- Write failing test first
- Implement feature to pass test
- Refactor with confidence
- Phase 1 requires automated tests for n8n integration

**Apply to Guestlove.me**:
- Phase 0: Visual verification acceptable for UI components (rapid prototyping)
- Phase 1: REQUIRED automated tests for all n8n integration code (services, hooks, API functions)
- Test coverage target: 80%+ for backend logic

---

## What NOT to Reuse

### Domain-Specific Logic

❌ **Don't Reuse** (Too Clarioo-specific):
- Vendor selection workflows
- Vendor comparison logic
- Project creation flows (except animation)
- Clarioo-specific data models (Vendor, Project)
- Industry-specific criteria

✅ **Do Reference** (Architectural Patterns):
- Multi-step wizard patterns
- Two-item comparison patterns
- Evidence gathering and synthesis
- Dynamic criteria generation patterns

---

### Configuration Files

❌ **Don't Copy Directly**:
- package.json dependencies (version mismatch)
- Environment variables (.env.example)
- Tailwind config (missing neobrutalism)
- ESLint/Prettier config (may need updates)

✅ **Do Review and Adapt**:
- Vite configuration patterns
- TypeScript configuration patterns
- Import alias setup
- Build optimization settings

---

## Migration Checklist for Adapting Components

When adapting a donor component, follow this checklist:

### 1. Study the Donor Component (5-10 min)
- [ ] Read component file in `00_DONOR/src/components/`
- [ ] Understand props interface
- [ ] Identify external dependencies (hooks, services)
- [ ] Note styling approach (Tailwind classes, inline styles)

### 2. Plan Adaptation (5 min)
- [ ] Determine adaptation level (Low/Medium/High)
- [ ] Identify what changes are needed (styling, logic, data model)
- [ ] Check if new props are needed
- [ ] Plan testing approach

### 3. Copy and Adapt (15-60 min)
- [ ] Copy component to new location in `src/components/`
- [ ] Rename component if needed
- [ ] Update imports (adjust paths, remove Clarioo-specific)
- [ ] Apply neobrutalism styling (bold borders, brutalist shadows)
- [ ] Update text content (vendor → hotel, project → analysis)
- [ ] Modify logic for new domain if needed
- [ ] Update props interface for new data models

### 4. Test and Verify (10-20 min)
- [ ] Visual verification in browser
- [ ] Test on mobile (320px+ width)
- [ ] Verify neobrutalism styling consistent
- [ ] Check accessibility (keyboard navigation, screen reader)
- [ ] Verify loading/error states work

### 5. Document (5 min)
- [ ] Add JSDoc comments to component
- [ ] Update PROGRESS.md with component completed
- [ ] Note any deviations from donor in sprint file

---

## Neobrutalism Styling Guide

When adapting donor components, apply these neobrutalism styles:

### Borders
```css
/* Donor (may have): */
border border-gray-200 rounded-lg

/* Guestlove.me (neobrutalism): */
border-4 border-black
```

### Shadows
```css
/* Donor (may have): */
shadow-lg  /* Blurred shadow */

/* Guestlove.me (neobrutalism): */
shadow-[8px_8px_0px_rgba(0,0,0,1)]  /* Brutalist offset shadow, no blur */
```

### Buttons
```css
/* Donor (may have): */
bg-blue-500 hover:bg-blue-600 rounded-md px-4 py-2

/* Guestlove.me (neobrutalism): */
bg-yellow-400 hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-[4px_4px_0px_rgba(0,0,0,1)] border-4 border-black px-6 py-3 font-bold
```

### Cards
```css
/* Donor (may have): */
bg-white rounded-xl shadow-md p-6

/* Guestlove.me (neobrutalism): */
bg-white border-4 border-black shadow-[8px_8px_0px_rgba(0,0,0,1)] p-6
```

### Colors
```css
/* Donor (may have): */
Subtle grays, blues, soft palette

/* Guestlove.me (neobrutalism): */
High contrast: black, white, yellow-400, cyan-400, pink-400, lime-400
```

**Reference**: neobrutalism.dev for more examples

---

## Phase-Specific Mapping Notes

### Phase 0: Mock Data Frontend

**Focus**: Reuse UI components, not service layer
- Copy and adapt all visual components (cards, buttons, modals)
- Reference loading animations
- Mock services load from JSON (don't copy donor API services yet)
- Goal: Beautiful, functional UI with fake data

### Phase 1: n8n AI Integration

**Focus**: Reference service and hook patterns
- Study donor n8n integration architecture
- Copy error handling patterns
- Copy localStorage caching strategies
- Adapt timeout and retry logic
- Goal: Swap mock data for real AI without changing UI

### Phase 2: Advanced Features

**Focus**: Reference authentication and persistence patterns
- Study user account management (if donor has it)
- Copy project saving patterns (if applicable)
- Reference data export patterns
- Goal: Add user accounts and history tracking

---

## Quick Reference Table: All Donor Components

| Donor Component | Target Component | Sprint | Adaptation | Priority |
|----------------|------------------|--------|-----------|----------|
| `HeroSection.tsx` | `HeroSection.tsx` | SP_001 | Low | High |
| `AnimatedInputs.tsx` | `AnimatedInputs.tsx` | SP_001 | Low | High |
| `CardCarousel.tsx` | `ThreePillarsDisplay.tsx` | SP_001 | Medium | High |
| Modal patterns | `HotelConfirmationCard.tsx` | SP_002 | Medium | High |
| Card layouts | `AlternativeHotelsList.tsx` | SP_002 | Low | Medium |
| `ProjectCreationAnimation.tsx` | `HotelLoadingAnimation.tsx` | SP_002 | Low | High |
| `ProjectCreationAnimation.tsx` | `CategoryLoadingAnimation.tsx` | SP_003 | Low | High |
| Card layouts | `CategoryDisplayCard.tsx` | SP_003 | Low | High |
| Card layouts | `EvidenceCardGrid.tsx` | SP_003 | Medium | High |
| `AccordionSection.tsx` | `CriteriaAccordion.tsx` | SP_004 | Low | High |
| `CriterionCard.tsx` | `CriterionCard.tsx` | SP_004 | Low | High |
| `SignalAntenna.tsx` | `ImportanceLevelBadge.tsx` | SP_004 | Low | Medium |
| `ShareDialog.tsx` | `PDFExportButton.tsx` | SP_004 | Medium | Low |
| `CriterionEditSidebar.tsx` | `CriteriaChat.tsx` | SP_005 | Medium | Medium |
| `VerticalBarChart.tsx` | Performance viz | SP_006 | Medium | Low |
| Card layouts | `EvaluationGrid.tsx` | SP_006 | Medium | High |
| Card layouts | `AssessmentCard.tsx` | SP_006 | Low | High |
| Modal patterns | `AssessmentDetailModal.tsx` | SP_006 | Medium | High |
| n8nService patterns | `n8nService.ts` | SP_008 | High | High |
| localStorage patterns | `storage.ts` | SP_012 | Low | High |
| `useCriteriaChat.ts` | `useCriteriaChat.ts` | SP_011 | High | Medium |

**Total Components to Adapt**: 21 identified
**High Priority**: 14 components
**Medium Priority**: 5 components
**Low Priority**: 2 components

---

## Success Metrics

### Reuse Efficiency
- **Target**: 60%+ of Phase 0 UI components adapted from donor (not built from scratch)
- **Target**: 80%+ of service patterns reference donor architecture
- **Target**: 100% of error handling follows donor standards

### Time Savings
- **Low Adaptation**: 15-30 min per component (vs. 1-2 hours from scratch)
- **Medium Adaptation**: 1-3 hours per component (vs. 4-6 hours from scratch)
- **High Adaptation**: 4-8 hours per feature (vs. 12-16 hours from scratch)

**Estimated Time Savings**: 40-50 hours total for Phase 0 (6 sprints)

---

**Document Status**: Complete high-level component mapping
**Next Actions**: Begin SP_001 implementation, reference this document when adapting components
**Maintenance**: Update as new mappings are discovered during implementation
**Version**: 1.0.0 - Initial mapping documentation

---

*For detailed sprint-by-sprint donor component usage, see PROJECT_ROADMAP.md*
*For current implementation progress, see PROGRESS.md*
*For donor codebase details, see 00_DONOR/README.md*
