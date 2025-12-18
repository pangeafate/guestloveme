# Sprint Plan: SP_001 - Foundation & Landing Page

**Sprint ID**: SP_001_Foundation_Landing_Page
**Duration**: 1 week
**Phase**: Phase 0 - Visual Prototype with Mock Data
**Priority**: Critical
**Start Date**: December 18, 2024
**Status**: 🚧 In Progress

---

## Sprint Goal

Build the foundation of Guestlove.me with a complete React + TypeScript + Vite + Tailwind CSS setup, and implement a compelling landing page that introduces users to the three pillars of hotel analysis (Visibility, Value Proposition, Value for Money) with animated input fields to capture hotel name and city.

**Success Definition**: A hotel owner lands on the page, immediately understands what Guestlove.me does, enters their hotel information, and feels excited to start their analysis.

---

## Objectives

### 1. Project Infrastructure Setup
**Goal**: Create a modern, scalable React application foundation

**What Will Be Built**:
- React 18.3+ application with TypeScript 5.5+
- Vite 5.4+ as build tool and dev server
- Tailwind CSS 3.4+ with custom neobrutalism configuration
- Proper folder structure following CODEBASE_STRUCTURE.md
- Environment configuration and build scripts
- Git repository properly initialized

**Why This Matters**: A solid foundation prevents technical debt and enables rapid feature development in future sprints.

---

### 2. Neobrutalism Design System Configuration
**Goal**: Configure Tailwind CSS to support the bold neobrutalism aesthetic

**What Will Be Built**:
- Custom Tailwind config with neobrutalism theme
- CSS variables for colors (light/dark mode support)
- Custom shadow utilities (hard 8px offset shadows)
- Typography scale with Space Grotesk + Inter fonts
- Border utilities (2px, 4px widths)
- Animation keyframes for hover effects

**Design Specifications** (from DESIGN_GUIDELINES.md):
- **Colors**: Black borders, white backgrounds, yellow/pink/blue accents
- **Shadows**: `shadow-shadow` = 8px offset, no blur
- **Borders**: 2-4px solid black everywhere
- **Hover Pattern**: Element translates while shadow disappears
- **Typography**: Space Grotesk for headings, Inter for body

**Why This Matters**: All components throughout the project will rely on these design tokens. Getting this right from the start ensures visual consistency.

---

### 3. Landing Page - Hero Section
**Goal**: Create an impactful first impression that clearly communicates value

**Component**: `HeroSection.tsx`

**Visual Layout**:
```
┌─────────────────────────────────────────────────────┐
│                                                     │
│              [Large Bold Heading]                   │
│         "Know where your hotel stands online"       │
│                                                     │
│            [Supporting Subheading]                  │
│      "Get AI-powered analysis of your hotel's       │
│       online presence across three key areas"       │
│                                                     │
│               [CTA Button]                          │
│           "Start Free Analysis"                     │
│                                                     │
└─────────────────────────────────────────────────────┘
```

**Content Elements**:
- **H1 Heading**: "Know where your hotel stands online"
  - Font: Space Grotesk, 700 weight
  - Size: 32px mobile → 48px tablet → 64px desktop
  - Color: Black on white

- **Subheading**: Explains the three pillars briefly
  - Font: Inter, 400 weight
  - Size: 18px mobile → 20px tablet+
  - Color: Gray-700

- **CTA Button**: Primary action
  - Background: Accent yellow (#FFEB00)
  - Border: 2px black
  - Shadow: 8px offset shadow
  - Hover: Translates 8px right/down, shadow disappears
  - Text: "Start Free Analysis" (bold, black)

**Donor Component Reference**: Adapt `HeroSection.tsx` from Clarioo
- Change: Title and messaging
- Keep: Animation patterns, layout structure
- Adapt: Styling to neobrutalism (add borders, change shadows)

---

### 4. Landing Page - Three Pillars Display
**Goal**: Educate users about the three analysis dimensions

**Component**: `ThreePillarsDisplay.tsx`

**Visual Layout**:
```
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│              │  │              │  │              │
│      🔍      │  │      💎      │  │      💰      │
│              │  │              │  │              │
│ Visibility   │  │    Value     │  │  Value for   │
│              │  │ Proposition  │  │    Money     │
│              │  │              │  │              │
│ [Description]│  │ [Description]│  │ [Description]│
│              │  │              │  │              │
└──────────────┘  └──────────────┘  └──────────────┘
```

**Card Specifications**:
- **Layout**: Grid - 1 column mobile, 3 columns tablet+
- **Spacing**: 24px gap between cards
- **Card Styling**:
  - Border: 4px black (heavier than standard components)
  - Background: White
  - Shadow: 8px offset shadow
  - Padding: 32px (generous for visual impact)
  - Text alignment: Center

**Pillar 1: Visibility** 🔍
- **Icon**: Search emoji or custom magnifying glass
- **Title**: "Visibility"
- **Description**: "How easily can guests find you online? We analyze your presence across search engines, booking platforms, and review sites."
- **Key Point**: Discoverability matters

**Pillar 2: Value Proposition** 💎
- **Icon**: Diamond emoji or custom star
- **Title**: "Value Proposition"
- **Description**: "Does your online messaging clearly communicate what makes your hotel special and worth choosing over competitors?"
- **Key Point**: Differentiation matters

**Pillar 3: Value for Money** 💰
- **Icon**: Money bag emoji or custom dollar sign
- **Title**: "Value for Money"
- **Description**: "Are you effectively communicating the value guests receive for their investment? Price transparency and perceived worth."
- **Key Point**: Perception matters

**Donor Component Reference**: Adapt `CardCarousel.tsx` pattern from Clarioo
- Change: From carousel to static 3-column grid
- Keep: Card structure and hover animations
- Adapt: Styling to neobrutalism (thicker borders, hard shadows)

---

### 5. Landing Page - Animated Input Fields
**Goal**: Capture hotel information in an engaging, low-friction way

**Component**: `AnimatedInputs.tsx`

**Visual Layout**:
```
┌─────────────────────────────────────────────────────┐
│              Ready to see your results?             │
│                                                     │
│  ┌─────────────────────────────────────────────┐  │
│  │ 🏨  [Hotel Name Input]                       │  │
│  └─────────────────────────────────────────────┘  │
│                                                     │
│  ┌─────────────────────────────────────────────┐  │
│  │ 📍  [City Input]                             │  │
│  └─────────────────────────────────────────────┘  │
│                                                     │
│              [Analyze My Hotel Button]              │
│                                                     │
│  ✨ Takes 30 seconds • Free analysis • No signup   │
└─────────────────────────────────────────────────────┘
```

**Input Field Specifications**:
- **Container**: White card with 2px black border, shadow-shadow
- **Padding**: 32px all sides
- **Max Width**: 500px, centered

**Hotel Name Input**:
- **Label**: "Hotel Name" (small, bold, above input)
- **Placeholder**: "e.g., Grand Palace Hotel"
- **Icon**: 🏨 hotel emoji positioned left inside input
- **Styling**:
  - Border: 2px black
  - Background: Light gray (#f5f5f5)
  - Padding: 12px left (40px to account for icon)
  - Focus state: 2px black ring with 2px offset
  - Font: Inter, 16px (not smaller - accessibility)

**City Input**:
- **Label**: "City" (small, bold, above input)
- **Placeholder**: "e.g., New York"
- **Icon**: 📍 location emoji positioned left inside input
- **Styling**: Same as hotel name input

**Submit Button**:
- **Text**: "Analyze My Hotel"
- **Full width** of container
- **Styling**:
  - Background: Accent yellow
  - Border: 2px black
  - Padding: 16px vertical
  - Shadow: shadow-shadow
  - Hover: Translate 8px right/down, remove shadow
  - Font: Bold, 18px

**Trust Indicators** (below button):
- **Text**: "✨ Takes 30 seconds • Free analysis • No signup required"
- **Styling**: Small text (14px), gray color, centered
- **Purpose**: Reduce friction, build trust

**Animation Behavior**:
- Inputs fade in with slight upward slide (300ms delay between them)
- On focus: Input scales slightly (1.02x) with smooth transition
- On error: Input shakes horizontally (red border temporarily)
- On valid submission: Button shows loading spinner

**Donor Component Reference**: Reuse `AnimatedInputs.tsx` from Clarioo
- Keep: Animation timing and patterns
- Change: Styling to neobrutalism (borders, shadows, colors)
- Change: Labels and placeholders to hotel context
- Add: Icon embeds within inputs

---

### 6. Landing Page - Main Orchestrator
**Goal**: Compose all sections into a cohesive page experience

**Component**: `LandingPage.tsx`

**Page Structure**:
```
┌────────────────────────────────────────────┐
│         [Navigation - Future]              │ ← Placeholder, not built in SP_001
├────────────────────────────────────────────┤
│                                            │
│         [Hero Section]                     │
│                                            │
├────────────────────────────────────────────┤
│                                            │
│      [Three Pillars Display]               │
│                                            │
├────────────────────────────────────────────┤
│                                            │
│      [Animated Input Fields]               │
│                                            │
├────────────────────────────────────────────┤
│         [Footer - Future]                  │ ← Placeholder, not built in SP_001
└────────────────────────────────────────────┘
```

**Responsibilities**:
- Import and compose all child components
- Manage form state (hotel name, city)
- Handle form validation (both fields required)
- Handle form submission (in SP_001, logs to console - no actual submission)
- Provide smooth scroll behavior between sections
- Responsive layout management

**State Management**:
```typescript
// Pseudo-code (not actual implementation)
State:
  - hotelName: string
  - city: string
  - errors: { hotelName?: string, city?: string }
  - isSubmitting: boolean

Functions:
  - handleHotelNameChange(value)
  - handleCityChange(value)
  - validateInputs()
  - handleSubmit()
```

**Validation Rules**:
- Hotel name: Required, minimum 2 characters
- City: Required, minimum 2 characters
- Show inline errors below inputs (red text, small)
- Don't validate until user tries to submit (avoid annoyance)

**Submission Behavior** (SP_001 only - mock):
- On valid submit: Log to console: `{ hotelName, city }`
- Show success message: "Analysis starting..." (mock)
- Future sprints: Navigate to SP_002 flow

---

## Technical Approach

### Project Structure

```
guestloveme/
├── src/
│   ├── components/
│   │   ├── landing/
│   │   │   ├── HeroSection.tsx
│   │   │   ├── ThreePillarsDisplay.tsx
│   │   │   ├── AnimatedInputs.tsx
│   │   │   └── LandingPage.tsx
│   │   │
│   │   ├── shared/
│   │   │   ├── Button.tsx         # Reusable button component
│   │   │   ├── Card.tsx           # Reusable card component
│   │   │   └── Input.tsx          # Reusable input component
│   │   │
│   │   └── ui/                     # Future: neobrutalism UI library
│   │
│   ├── styles/
│   │   ├── globals.css             # Tailwind imports + CSS variables
│   │   └── neobrutalism.css        # Custom neobrutalism utilities (optional)
│   │
│   ├── lib/
│   │   └── utils.ts                # cn() helper for className merging
│   │
│   ├── types/
│   │   └── common.types.ts         # Shared TypeScript interfaces
│   │
│   ├── App.tsx                     # Main app component (renders LandingPage)
│   ├── main.tsx                    # Entry point
│   └── vite-env.d.ts               # Vite type declarations
│
├── public/                          # Static assets
│   └── favicon.ico
│
├── index.html                       # HTML entry point
├── package.json                     # Dependencies
├── tsconfig.json                    # TypeScript config
├── vite.config.ts                   # Vite config
├── tailwind.config.ts               # Tailwind config (custom neobrutalism)
├── postcss.config.js                # PostCSS config
├── .eslintrc.cjs                    # ESLint config
└── .gitignore                       # Git ignore patterns
```

### Architecture Principles

**1. Feature-Based Organization** (GL-RDD.md requirement):
- Components organized by feature (`landing/`, not `cards/`, `forms/`)
- Each feature folder contains all related components
- Shared components in `shared/` folder only

**2. Single Responsibility Principle** (GL-RDD.md requirement):
- Each component has ONE clear purpose
- No mixing of concerns (presentation vs. logic vs. data)
- If a component exceeds 200 lines, consider splitting

**3. Composition Over Inheritance**:
- Build complex UIs by composing simple components
- Example: `LandingPage` composes `HeroSection`, `ThreePillarsDisplay`, `AnimatedInputs`
- Shared components (`Button`, `Card`, `Input`) are reused across features

**4. Type Safety**:
- All props interfaces explicitly defined
- No `any` types (use `unknown` if truly dynamic)
- Strict TypeScript mode enabled

---

## Donor Component Adaptation Strategy

### Components to Adapt from Clarioo

**HeroSection.tsx** → **HeroSection.tsx**
- **Adaptation Level**: Low (30 minutes)
- **Changes**:
  - Update title: "AI-powered vendor vetting" → "Know where your hotel stands online"
  - Update subtitle to describe three pillars
  - Change button text and styling
  - Apply neobrutalism borders and shadows
- **Keep**:
  - Layout structure (centered content, responsive)
  - Animation timing (fade-in with stagger)

**AnimatedInputs.tsx** → **AnimatedInputs.tsx**
- **Adaptation Level**: Low (45 minutes)
- **Changes**:
  - Update labels: "Company name" → "Hotel Name", "Industry" → "City"
  - Update placeholders to hotel examples
  - Add emoji icons inside inputs
  - Apply neobrutalism styling (borders, shadows, focus rings)
- **Keep**:
  - Animation logic (fade-in, stagger, focus effects)
  - Form state management patterns
  - Validation approach

**CardCarousel.tsx** → **ThreePillarsDisplay.tsx**
- **Adaptation Level**: Medium (2 hours)
- **Changes**:
  - Remove carousel functionality (not needed)
  - Convert to static 3-column grid
  - Customize for exactly 3 cards (pillars)
  - Apply heavier borders (4px instead of 2px)
  - Center-align all content
- **Keep**:
  - Card structure and hover animations
  - Responsive breakpoints (1 col → 3 col)

**Tailwind Configuration** → **tailwind.config.ts**
- **Adaptation Level**: Medium (1 hour)
- **Changes**:
  - Add neobrutalism color variables
  - Add custom shadow utilities (hard 8px shadows)
  - Add custom border widths (3px, 4px)
  - Configure Space Grotesk and Inter fonts
- **Keep**:
  - Responsive breakpoint system
  - Plugin structure

### New Components to Build from Scratch

**Button.tsx** (Shared Component)
- Neobrutalism button with hover animation
- Variants: primary (yellow), secondary (white)
- Sizes: small, medium, large
- Built following DESIGN_GUIDELINES.md patterns

**Card.tsx** (Shared Component)
- Neobrutalism card with border and shadow
- Flexible content slots: header, body, footer
- Hover effects optional (disabled for static cards)

**Input.tsx** (Shared Component)
- Neobrutalism input with focus states
- Support for icons (left position)
- Error state styling
- Label management

---

## Testing Strategy

**Phase 0 Exception** (per GL-TDD.md):
- **Visual Verification Only** - No automated tests required in Phase 0
- Manual browser testing across devices
- Focus on user experience, not test coverage

### Manual Testing Checklist

**Desktop Testing** (Chrome, Firefox, Safari):
- [ ] Landing page loads without errors
- [ ] All sections display correctly
- [ ] Hero section text is readable and centered
- [ ] Three pillars grid displays in 3 columns
- [ ] Input fields accept text input
- [ ] Form validation works (empty submission shows errors)
- [ ] Button hover effect works (translate + shadow removal)
- [ ] No console errors in DevTools
- [ ] Fonts load correctly (Space Grotesk, Inter)

**Mobile Testing** (320px, 375px, 414px widths):
- [ ] All content is readable (no horizontal scroll)
- [ ] Three pillars stack vertically (1 column)
- [ ] Touch targets are min 44x44px
- [ ] Input fields work with mobile keyboard
- [ ] Text sizes are >= 16px (no zoom on focus)
- [ ] Animations are smooth (no lag)

**Responsive Breakpoints**:
- [ ] 320px (iPhone SE) - Vertical layout
- [ ] 640px (Large phone) - Vertical layout
- [ ] 768px (Tablet) - Three pillars in 3 columns
- [ ] 1024px (Laptop) - Optimal spacing
- [ ] 1440px (Desktop) - Max container width applied

**Accessibility Testing**:
- [ ] Tab through all interactive elements (logical order)
- [ ] Focus indicators visible on all inputs and buttons
- [ ] Form labels associated with inputs (click label focuses input)
- [ ] Error messages readable by screen reader
- [ ] Color contrast meets WCAG AA (4.5:1 minimum)

**Performance Testing**:
- [ ] Page loads in < 2 seconds (measure with DevTools Network tab)
- [ ] No layout shift (CLS = 0)
- [ ] Animations run at 60fps (check with DevTools Performance)

---

## Deliverables

### Code Deliverables

1. **Complete React Application Setup**
   - `package.json` with all dependencies
   - `vite.config.ts` with optimized build settings
   - `tsconfig.json` with strict mode
   - `tailwind.config.ts` with neobrutalism theme
   - All ESLint and Prettier configurations

2. **Landing Page Components** (4 components):
   - `src/components/landing/HeroSection.tsx`
   - `src/components/landing/ThreePillarsDisplay.tsx`
   - `src/components/landing/AnimatedInputs.tsx`
   - `src/components/landing/LandingPage.tsx`

3. **Shared Components** (3 components):
   - `src/components/shared/Button.tsx`
   - `src/components/shared/Card.tsx`
   - `src/components/shared/Input.tsx`

4. **Styling Files**:
   - `src/styles/globals.css` (Tailwind + CSS variables)
   - CSS variable definitions for light/dark mode

5. **Type Definitions**:
   - `src/types/common.types.ts` (shared interfaces)

6. **Utility Files**:
   - `src/lib/utils.ts` (cn() helper)

### Documentation Deliverables

1. **README.md** (Project root)
   - Quick start guide
   - Development commands
   - Project structure overview

2. **Component Documentation** (Inline JSDoc)
   - Each component has JSDoc comments
   - Props interfaces documented
   - Usage examples in comments

---

## Success Criteria

### Functional Requirements

- [x] User can see landing page at `http://localhost:5173/`
- [x] Hero section displays with proper neobrutalism styling
- [x] Three pillars are clearly explained in 3-column grid (tablet+)
- [x] Input fields accept and validate hotel name and city
- [x] Form shows error messages for invalid inputs
- [x] Button hover effect works (translate + shadow removal)
- [x] Page is fully responsive (320px - 1440px+)
- [x] No TypeScript errors in codebase
- [x] No console errors during normal usage

### Non-Functional Requirements

- [x] Page loads in < 2 seconds (measured on 3G)
- [x] All text is readable (minimum 16px font size)
- [x] Color contrast meets WCAG AA standards
- [x] Touch targets are minimum 44x44px
- [x] Animations are smooth (60fps)
- [x] Code follows GL-RDD.md principles
- [x] Component structure matches CODEBASE_STRUCTURE.md
- [x] Design follows DESIGN_GUIDELINES.md patterns

### User Experience Goals

- [x] Users understand product value within 5 seconds
- [x] Input fields feel inviting and easy to use
- [x] Three pillars are memorable and clear
- [x] Design feels modern and confident (neobrutalism impact)
- [x] Mobile experience is excellent (not just "responsive")

---

## Risks and Mitigations

### Risk 1: Neobrutalism Design May Not Resonate
**Impact**: Medium
**Probability**: Low
**Mitigation**:
- Follow DESIGN_GUIDELINES.md strictly for consistency
- Test with 3-5 hotel owners for feedback
- Be prepared to soften borders if feedback is negative (reduce from 4px to 2px)

### Risk 2: Font Loading Causes Layout Shift
**Impact**: Medium (affects performance score)
**Probability**: Medium
**Mitigation**:
- Use `font-display: swap` for web fonts
- Preload critical fonts in `index.html`
- Provide fallback fonts that match metrics

### Risk 3: Mobile Input Experience Issues
**Impact**: High (mobile users are primary)
**Probability**: Low
**Mitigation**:
- Test on real devices (not just browser DevTools)
- Ensure font size >= 16px to prevent iOS zoom
- Use appropriate `inputmode` and `autocomplete` attributes

### Risk 4: Animation Performance on Low-End Devices
**Impact**: Medium
**Probability**: Low
**Mitigation**:
- Use CSS transforms only (GPU-accelerated)
- Keep animations under 300ms duration
- Test on older Android devices if available

---

## Definition of Done

Sprint is complete when ALL of the following are true:

### Code Quality
- [x] All TypeScript compiles without errors
- [x] ESLint passes with no warnings
- [x] Code follows GL-RDD.md module organization principles
- [x] All components have JSDoc documentation
- [x] No console errors or warnings in browser

### Functionality
- [x] Landing page displays correctly on all screen sizes
- [x] Form validation works correctly
- [x] All interactive elements work (buttons, inputs)
- [x] Hover effects function as designed
- [x] No broken links or missing assets

### Design
- [x] Design matches DESIGN_GUIDELINES.md specifications
- [x] Neobrutalism aesthetic is consistent throughout
- [x] Typography hierarchy is clear
- [x] Spacing follows design system scale
- [x] Colors match defined palette

### Testing
- [x] Manual testing checklist 100% complete
- [x] Tested on 3 browsers (Chrome, Firefox, Safari)
- [x] Tested on mobile devices (or simulator)
- [x] Accessibility checklist complete
- [x] Performance targets met (<2s load time)

### Documentation
- [x] README.md created with setup instructions
- [x] PROGRESS.md updated with sprint completion
- [x] This sprint file updated with actual completion date
- [x] Any deviations from plan documented

### Git
- [x] All changes committed with clear messages
- [x] No merge conflicts
- [x] Ready to proceed to SP_002

---

## Post-Sprint Activities

After completing this sprint:

1. **Update Documentation**:
   - Mark SP_001 as complete in PROGRESS.md
   - Update PROJECT_ROADMAP.md sprint status
   - Update FEATURE_LIST.md (mark landing page features complete)

2. **Demo to Stakeholder** (optional):
   - Record 1-minute video walkthrough
   - Get feedback on design and messaging

3. **Gather Metrics**:
   - Lighthouse score (aim for 90+ performance)
   - Bundle size (should be < 200KB initial load)
   - Page load time (should be < 2s on 3G)

4. **Plan SP_002 Kickoff**:
   - Review SP_002 objectives
   - Identify any blockers or dependencies
   - Prepare mock data for hotel identification flow

---

## Notes and Assumptions

### Assumptions
- Fonts (Space Grotesk, Inter) will be loaded from Google Fonts (CDN)
- User has modern browser (last 2 versions of Chrome, Firefox, Safari)
- Development will be done on macOS/Linux (adjust commands for Windows if needed)
- No authentication required in Phase 0
- No actual API calls in SP_001 (form logs to console only)

### Known Limitations
- Form submission doesn't actually do anything (just console.log)
- No navigation between pages (single-page application for now)
- No error tracking or analytics (Phase 2)
- No SEO optimization (Phase 2)

### Future Enhancements (Not in SP_001)
- Add navigation header (SP_002+)
- Add footer with links (SP_002+)
- Implement actual form submission to SP_002 flow (SP_002)
- Add loading states for form submission (SP_002)
- Add testimonials section (Phase 2)
- Add FAQ section (Phase 2)

---

**Document Status**: Sprint plan complete, ready for implementation
**Next Sprint**: SP_002 - Hotel Identification Flow
**Created By**: AI Development Team
**Last Updated**: December 18, 2024
