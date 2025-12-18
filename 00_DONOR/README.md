# Clarioo Donor Codebase

**Date Archived**: December 18, 2024
**Original Project**: Clarioo - AI-Powered Vendor Selection Platform
**Final Version**: v4.0.0 (SP_021 Complete - Project Templates Feature)
**Purpose**: Donor codebase for Guestlove.me development

---

## What Is This?

This folder contains the complete Clarioo codebase, which serves as the DONOR for building Guestlove.me (hotel analysis platform). Components, animations, and patterns from Clarioo are being reused and adapted for the new service.

---

## Directory Structure

```
00_DONOR/
├── src/                          # Clarioo source code (React + TypeScript + Vite)
│   ├── components/               # 50+ React components
│   ├── services/                 # n8nService.ts (1,895 lines), templateService, etc.
│   ├── hooks/                    # 17 custom hooks
│   ├── types/                    # TypeScript definitions
│   ├── data/                     # Mock data and templates
│   └── utils/                    # Utility functions
│
├── 00_PLAN/                      # Original planning documents
│   ├── VISION.md                 # Clarioo vision (empty in original)
│   ├── USER_STORIES.md           # User stories (v3.9.0)
│   └── FEATURE_LIST.md           # Feature tracking (v3.9.0)
│
├── 00_IMPLEMENTATION/            # Implementation documentation
│   ├── ARCHITECTURE.md           # System architecture (v3.8.0)
│   ├── CODEBASE_STRUCTURE.md     # File organization (v3.8.0)
│   ├── PROGRESS.md               # Development tracking (v4.0.0)
│   ├── PROJECT_ROADMAP.md        # Sprint history (v4.0.0)
│   └── SPRINTS/                  # Sprint documentation (SP_006-SP_021)
│
├── .git_archived/                # Archived Git history (DO NOT RESTORE)
│   └── README.md                 # Critical safety warning
│
├── node_modules/                 # Dependencies
├── dist/                         # Build output
├── public/                       # Static assets
├── test/                         # Test files and setup
│
├── DOCUMENTATION_REVIEW.md       # Comprehensive documentation analysis (Dec 18, 2024)
├── CLAUDE.md                     # Development guidelines
├── START-UP.md                   # Onboarding guide
│
└── [40+ additional .md files]    # Technical analyses, guides, error logs
```

---

## Key Technologies

- **Frontend**: React 18.3.1, TypeScript 5.5.3, Vite 5.4.1
- **UI**: Tailwind CSS 3.4.11, shadcn/ui, Framer Motion 12.23.24
- **AI Integration**: 9 n8n webhooks (GPT-4o-mini, Perplexity)
- **Data Persistence**: localStorage (no backend database)
- **Routing**: React Router DOM 6.26.2

---

## Clarioo Development History

### Phase 0: Visual Prototype (SP_006 - SP_015)
- **Duration**: October - November 2024
- **Focus**: UI/UX foundation, component architecture
- **Sprints**: 10 sprints establishing design system

### Phase 1: n8n AI Integration (SP_016 - SP_021)
- **Duration**: November 23 - December 11, 2024
- **Focus**: Real AI integration via n8n webhooks
- **Sprints**: 6 sprints implementing 9 active webhooks

### Final State (v4.0.0)
- 9 active n8n webhooks operational
- localStorage persistence for all data
- Project templates feature (SP_021)
- Two-stage progressive vendor comparison (SP_018)
- Executive summary generation (SP_019)
- Email collection with device analytics (SP_017)

---

## Reusable Components for Guestlove.me

### High-Value Components
1. **Landing Page Components** - Hero sections, animations, input flows
2. **Chat Interface** - Criteria refinement chat → Hotel criteria chat
3. **Accordion System** - Criteria organization → Hotel category criteria
4. **Loading Animations** - Project creation animations → Hotel analysis animations
5. **Card Components** - Template cards, vendor cards → Hotel evaluation cards
6. **Modal System** - Various modals for confirmations and displays

### Services Layer
- **n8nService.ts** - Template for AI webhook integration
- **templateService.ts** - Template data management pattern
- **storageService.ts** - localStorage utilities

### Design Patterns
- **Component reusability** (`readOnly` prop pattern from SP_021)
- **Progressive loading** (Stage 1 → Stage 2 comparison pattern)
- **Caching strategy** (localStorage for summaries)
- **Error handling** (graceful degradation, retry mechanisms)

---

## Important Notes

### ⚠️ Git History Safety
The `.git_archived/` folder contains the complete Clarioo Git history. **DO NOT** restore this to the root directory, as it's connected to the Clarioo GitHub repository.

### 📋 Documentation Status
Documentation was comprehensively reviewed on December 18, 2024. Key findings:
- PROGRESS.md & PROJECT_ROADMAP.md: Current and accurate (v4.0.0)
- USER_STORIES.md & FEATURE_LIST.md: 7 days behind (v3.9.0)
- ARCHITECTURE.md: 18 days behind (v3.8.0)
- 33 specific inconsistencies identified and documented

### 🔄 Donor Mapping
See `DONOR_MAPPING.md` in the root Guestlove.me directory for high-level component mapping between Clarioo and Guestlove.me.

---

## How to Use This Donor

1. **Reference Components**: Browse `src/components/` for reusable UI patterns
2. **Copy Animations**: Extract animations from landing page components
3. **Adapt Services**: Use n8nService.ts as template for AI integration
4. **Reuse Hooks**: Custom hooks for state management and data fetching
5. **Learn Patterns**: Study sprint documentation for architectural decisions

---

*This is a reference archive. Active development continues in the Guestlove.me project.*
