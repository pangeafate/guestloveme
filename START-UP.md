# START-UP Guide for New AI Agents

This guide helps new AI agents quickly understand the Guestlove.me codebase and development workflow.

---

## When NOT Familiar with the Codebase

Follow these steps in order to understand the project:

### Step 1: Understand the Vision (5 minutes)
Read these documents to understand WHAT we're building:

1. **VISION.md** - Product vision for hotel online presence analysis platform
2. **USER_STORIES.md** - Hotel owner personas (Sarah, Michael) and user journeys
3. **FEATURE_LIST.md** - 28 features organized by 6 sections

**Goal**: Understand the product vision (hotel analysis across 3 pillars: Visibility, Value Proposition, Value for Money), target users (hotel owners), and feature scope.

---

### Step 2: Understand the Architecture (10 minutes)
Read these documents to understand HOW it's built:

1. **ARCHITECTURE.md** - System architecture for Phase 0 (mock data) and Phase 1 (n8n AI integration)
2. **CODEBASE_STRUCTURE.md** - Detailed file organization, import aliases, and component structure
3. **DESIGN_GUIDELINES.md** - Neobrutalism design system (colors, typography, components, patterns)
4. **00_DONOR/README.md** - Clarioo donor codebase reference (reusable components and patterns)

**Goal**: Understand the two-phase architecture (mock data → n8n webhooks), codebase organization by feature (not by type), neobrutalism design patterns, and which donor components to reuse.

---

### Step 3: Understand Development Principles (5 minutes)
Read the development guidelines you MUST follow:

1. **CLAUDE.md** - Core development rules (testing, agents, Git workflow)
2. **00_DONOR/00_IMPLEMENTATION/GL-RDD.md** - README-Driven Development guidelines (from donor)
3. **00_DONOR/00_IMPLEMENTATION/GL-TDD.md** - Test-Driven Development framework (from donor)
4. **00_DONOR/00_IMPLEMENTATION/GL-ERROR-LOGGING.md** - Error handling standards (from donor)

**Goal**: Understand development methodology (TDD for n8n integration, visual verification acceptable for UI/UX).

---

### Step 4: Understand Implementation Progress (5 minutes)
Read these documents to understand WHERE we are:

1. **PROJECT_ROADMAP.md** - 18 sprints across 3 phases with donor component references
2. **PROGRESS.md** - Active tracking document (updated after each sprint)
3. **00_IMPLEMENTATION/SPRINTS/** - Individual sprint plan files (when implementation starts)

**Goal**: Understand current phase (Phase 0 planning complete, implementation not started), sprint organization (SP_001 through SP_018), and donor component mapping.

---

### Step 5: Understand the Donor Codebase (5 minutes)
Reference these files to understand what we're reusing:

1. **00_DONOR/README.md** - Complete overview of Clarioo codebase
2. **DONOR_MAPPING.md** - High-level component mapping (Clarioo → Guestlove.me)
3. **00_DONOR/src/** - Browse donor source code when adapting components

**Goal**: Understand which Clarioo components to reuse (AnimatedInputs, AccordionSection, CriterionCard, etc.) and how to adapt them.

---

### Step 6: Verify Folder Structure (1 minute)
Ensure these folders exist with correct organization:

```
/
├── 00 MIGRATION/                  # Original task and vision documents
├── 00_DONOR/                      # Clarioo donor codebase (reference only)
│   ├── src/                       # Donor source code
│   ├── 00_PLAN/                   # Donor planning docs
│   ├── 00_IMPLEMENTATION/         # Donor implementation docs (GL-RDD, GL-TDD, etc.)
│   └── .git_archived/             # Archived Git history (DO NOT RESTORE)
│
├── 00_IMPLEMENTATION/             # Guestlove.me implementation folder
│   └── SPRINTS/                   # Sprint plans (created during implementation)
│
├── src/                           # Guestlove.me source code
│   └── data/
│       └── mock/                  # Mock JSON files for Phase 0
│           ├── hotelIdentification.json
│           ├── categoryIdentification.json
│           ├── criteriaByCategory.json
│           ├── criteriaEvaluation.json
│           └── README.md
│
├── VISION.md                      # Guestlove.me vision
├── USER_STORIES.md                # Hotel owner personas
├── FEATURE_LIST.md                # 28 features
├── ARCHITECTURE.md                # System architecture
├── CODEBASE_STRUCTURE.md          # File organization
├── PROJECT_ROADMAP.md             # Sprint planning
├── PROGRESS.md                    # Development tracking
├── START-UP.md                    # This file
├── DONOR_MAPPING.md               # Component mapping
└── CLAUDE.md                      # Development guidelines
```

---

## When Working on the Project

### Development Workflow

**Before Building Any Feature:**

1. **Check PROJECT_ROADMAP.md** - Find the sprint number (SP_001 through SP_018) and verify it's planned
2. **Create Sprint Plan** in `/00_IMPLEMENTATION/SPRINTS/`
   - Naming: `SP_XXX_Description.md` (e.g., `SP_001_Foundation_Landing_Page.md`)
   - Content: Plain English description of what will be implemented (no code)
   - Include donor component references and new components to create
   - Include charts/diagrams where helpful
3. **Update PROGRESS.md** - Mark the sprint as "in progress" with start date

**While Building:**

4. **Reference DONOR_MAPPING.md** - Check which donor components to reuse
5. **Browse 00_DONOR/src/** - Study donor component implementation before adapting
6. **Use Mock Data** - Load from `src/data/mock/` JSON files (Phase 0 only)
7. **Follow GL-RDD.md** - Document before implementing
8. **Follow GL-TDD.md** - Automated tests for n8n integration (Phase 1); visual verification for UI (Phase 0)
9. **Follow GL-ERROR-LOGGING.md** - Implement proper error handling

**After Completing Sprint:**

10. **Update Documentation** using appropriate agent:
    - PROGRESS.md (mark sprint complete, update metrics)
    - PROJECT_ROADMAP.md (update sprint status)
    - FEATURE_LIST.md (mark features implemented)
    - USER_STORIES.md (update implementation status)

**For Multi-File Sprints:**

11. **Create Sprint Folder** if the sprint produces multiple files:
    - Create: `/00_IMPLEMENTATION/SPRINTS/SP_XXX_Description/`
    - Put all supplementary files in this folder
    - Keep main sprint plan at root level: `SP_XXX_Description.md`

---

## Best Practices

### Always Follow These Principles

1. ✅ **Mock First, AI Later** - Phase 0 uses mock JSON; Phase 1 swaps to n8n webhooks
2. ✅ **Reuse Donor Components** - Check DONOR_MAPPING.md before creating new components
3. ✅ **Neobrutalism Design** - Bold borders (2-4px), brutalist shadows (8px offset), high contrast
4. ✅ **Feature-Based Organization** - Group by feature (hotel/, criteria/), not by type (cards/, modals/)
5. ✅ **Test-Driven Development** - Automated tests for n8n integration; visual verification for UI
6. ✅ **README-Driven Development** - Document before implementing
7. ✅ **Use Appropriate Agents** - Leverage specialized agents for complex tasks
8. ✅ **Run Agents in Parallel** - Use multiple agents simultaneously when possible

### Never Do These Things

1. ❌ **Don't skip documentation** - Always update all affected documentation files after each sprint
2. ❌ **Don't write code before tests** - Automated tests required for n8n integration (Phase 1)
3. ❌ **Don't modify donor codebase** - 00_DONOR/ is read-only reference; copy and adapt to src/
4. ❌ **Don't restore archived Git** - .git_archived/ must stay archived to prevent Clarioo pushes
5. ❌ **Don't use Docker** - Until project is production-ready (per CLAUDE.md)
6. ❌ **Don't push to GitHub** - Unless explicitly requested by user

---

## Phase-Specific Guidelines

### Phase 0: Visual Prototype with Mock Data (Current Phase)

**Objectives**:
- Build complete UI/UX with all 28 features
- Use mock JSON files from `src/data/mock/`
- Test with 10+ hotel owners for feedback
- No backend or AI integration yet

**Testing Approach**:
- Visual verification acceptable for UI components
- No automated tests required yet
- Manual testing of user flows

**Key Files**:
- `src/data/mock/hotelIdentification.json` - Hotel search results
- `src/data/mock/categoryIdentification.json` - Category + evidence
- `src/data/mock/criteriaByCategory.json` - 15-20 criteria per category
- `src/data/mock/criteriaEvaluation.json` - Complete evaluation matrix

**Success Criteria**:
- All 6 sprints complete (SP_001 - SP_006)
- 80%+ users complete full mock analysis
- 70%+ confirm hotel identity correctly
- Mobile-responsive (320px+)

---

### Phase 1: n8n AI Integration (Future)

**Objectives**:
- Replace mock data with real AI via n8n webhooks
- Implement 4 n8n workflows (hotel ID, category ID, criteria generation, evaluation)
- Add localStorage persistence
- Keep UI unchanged (swap data source only)

**Testing Approach**:
- **REQUIRED**: Automated tests for all n8n integration code
- Services, hooks, API functions must have test coverage
- UI components can still use visual verification

**Migration Pattern**:
```typescript
// Phase 0 (Mock)
import hotelData from '@/data/mock/hotelIdentification.json'
const { hotel } = hotelData

// Phase 1 (n8n) - Same component, different service
const response = await fetch(n8nWebhookURL, { method: 'POST', body: JSON.stringify({ hotelName, city }) })
const { hotel } = await response.json()
```

**Success Criteria**:
- 95%+ hotel identification accuracy
- 85%+ category identification agreement
- Webhooks complete within SLA (60s, 120s, 180s)
- <10% error rate on webhooks

---

### Phase 2: Product Polish & Features (Future)

**Objectives**:
- User authentication (Clerk or Auth0)
- Project saving and history
- Progress tracking (monthly re-analysis)
- Advanced features (competitor comparison, multi-property)

**Testing Approach**:
- Full automated test coverage for all backend logic
- E2E tests for critical user flows
- Performance testing for scale

---

## MCP Server Usage Guidelines

### General Rules

- **USE SUBAGENTS FOR MCP CALLS** - Never call MCP tools directly from main agent
- **Combine Multiple MCPs** - For complex tasks (e.g., Playwright + Neo4j testing)
- **Use Context 7 First** - Get current documentation for React, Tailwind, Neobrutalism
- **Specify Browser/Device** - For Playwright when testing responsive designs

### Available MCP Servers

- **Playwright** - Browser automation and testing
- **Sequential Thinking** - Complex multi-step problem analysis
- **Context 7** - Access to current framework documentation
- **Browser Tools** - DevTools integration, screenshots, audits
- **Fetch** - Web content fetching with image support
- **n8n** - Workflow automation (Phase 1)

---

## Quick Reference

### Current Project Status

- **Phase**: Phase 0 - Documentation Complete, Implementation Pending
- **Current Sprint**: Pre-development (ready for SP_001)
- **Technology**: React 18.3+ TypeScript 5.5+ Vite 5.4+ Tailwind CSS 3.4+
- **Design System**: Neobrutalism (bold borders, brutalist shadows, high contrast)
- **Data Source**: Mock JSON files in `src/data/mock/`
- **AI Backend**: Not yet (Phase 1 will use n8n + GPT-4 + Perplexity)
- **Testing**: Visual verification for UI; automated tests for n8n integration (Phase 1)
- **Donor Codebase**: Clarioo in `00_DONOR/` (reference only)

### Key Files to Check First

1. `PROGRESS.md` - Current status and what's been completed
2. `PROJECT_ROADMAP.md` - Sprint timeline (SP_001 - SP_018)
3. `DESIGN_GUIDELINES.md` - Neobrutalism design system reference
4. `DONOR_MAPPING.md` - Which donor components to reuse
5. `ARCHITECTURE.md` - Mock data → n8n migration pattern

### Phase 0 Sprint Overview

| Sprint | Name | Duration | Key Components |
|--------|------|----------|----------------|
| SP_001 | Foundation & Landing Page | 1 week | HeroSection, AnimatedInputs, ThreePillarsDisplay |
| SP_002 | Hotel Identification Flow | 1 week | HotelConfirmationCard, AlternativeHotelsList |
| SP_003 | Category Discovery & Evidence | 1 week | CategoryDisplayCard, EvidenceCardGrid |
| SP_004 | Criteria Management | 1 week | CriteriaAccordion, CriterionCard, PDFExportButton |
| SP_005 | Criteria Chat Interface | 1 week | CriteriaChat (mock interactions) |
| SP_006 | Evaluation Matrix & Recommendations | 1.5 weeks | EvaluationGrid, AssessmentCard, RecommendationCard |

### Common Tasks

| Task | Steps |
|------|-------|
| **Start new sprint** | Check roadmap → Create sprint plan → Update PROGRESS.md → Reference donor components → Build → Update docs |
| **Adapt donor component** | Check DONOR_MAPPING.md → Study 00_DONOR/src/ → Copy to src/components/ → Adapt styling/logic → Test |
| **Use mock data** | Import from @/data/mock/ → Apply 2s delay for realism → Return JSON structure |
| **Fix bug** | Identify → Write failing test (if n8n) → Fix → Verify → Update docs |
| **Review code** | Check neobrutalism styling → Verify layer boundaries → Check error handling → Verify mobile responsive |

---

## Hotel Category Reference

**20+ Hotel Categories** (examples from criteriaByCategory.json):

- Conference Hotel - Meetings, events, business facilities
- Boutique Hotel - Unique design, personalized service
- Business Hotel - Corporate travelers, work amenities
- Luxury Resort - High-end amenities, spa, fine dining
- Budget Hotel - Value pricing, essential services
- Family Hotel - Kid-friendly, family activities
- Airport Hotel - Proximity to airport, transit convenience
- Casino Hotel - Gaming, entertainment, nightlife
- Eco-Friendly Hotel - Sustainability, green practices
- Historic Hotel - Heritage building, cultural significance
- ...and 10+ more

Each category has 15-20 specific criteria for evaluation.

---

## Neobrutalism Design System

**Complete Reference**: See `DESIGN_GUIDELINES.md` for full design system documentation

### Key Characteristics

- **Bold Borders**: 2-4px solid black borders on all cards, buttons, inputs
- **Brutalist Shadows**: 8px offset shadows (not blur), creates "lifted" effect
- **High Contrast**: Black text on white, bright accent colors (yellow, cyan, pink)
- **Blocky Buttons**: Large, rectangular buttons with bold borders
- **No Gradients**: Flat colors only, no subtle transitions
- **Geometric Shapes**: Sharp corners, rectangular layouts

### Tailwind Classes to Use

```
border-4 border-black
shadow-[8px_8px_0px_rgba(0,0,0,1)]
bg-white
text-black
hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-[4px_4px_0px_rgba(0,0,0,1)]
```

**References**:
- `DESIGN_GUIDELINES.md` - Complete design system with all patterns
- neobrutalism.dev - Original inspiration and examples

---

## Assessment Icon Reference

**4-Level Assessment System**:

- ⭐ **Great** - Criterion is well-implemented with strong evidence
- ✓ **OK** - Criterion is adequately addressed
- ⚠ **Needs Improvement** - Criterion has gaps or weaknesses
- ? **No Evidence** - Cannot verify criterion from available data

Used in evaluation matrix (SP_006) and recommendation priorities.

---

*Last Updated: December 18, 2024*
*Version: 1.0.0*
*Phase: Phase 0 - Documentation Complete*
*Status: Ready for SP_001 Implementation*
