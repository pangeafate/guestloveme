# Guestlove.me — Feature List

**Version**: 1.0.0
**Last Updated**: December 18, 2024
**Status**: Phase 0 - Feature Planning
**Total Features**: 28 features across 6 main sections

---

## Feature Organization

Features are organized by the 6 main user flow sections:

1. **Landing & Hero** (4 features)
2. **Hotel Identification** (4 features)
3. **Category Discovery** (5 features)
4. **Criteria Management** (6 features)
5. **Evaluation Matrix** (5 features)
6. **Recommendations & Export** (4 features)

---

## Section 1: Landing & Hero (4 Features)

### F-001: Hero Section with Three Pillars
**Priority**: High
**Phase**: 0 (Mock Data)
**Donor Component**: HeroSection.tsx

**Description**:
Landing page hero explaining Guestlove.me value proposition with three pillars of occupancy.

**Elements**:
- Main title: "Guestlove.me will improve your hotel occupancy and services utilization"
- Subtitle: "We scan your niche and identify easy wins that attract guests"
- Three pillar cards:
  1. Visibility (Can guests find you?)
  2. Value Proposition (Does your story resonate?)
  3. Value for Money (How do you compare to competition?)

**Design**:
- Neobrutalism styling: bold borders, high contrast, brutalist shadows
- Gradient text for main title
- Card-based pillar display

**Success Criteria**:
- Users understand what Guestlove.me does within 5 seconds
- Three pillars resonate with hotel owner pain points

---

### F-002: Animated Input Fields
**Priority**: High
**Phase**: 0 (Mock Data)
**Donor Component**: AnimatedInputs.tsx

**Description**:
Eye-catching input fields for hotel name and city with engaging animations.

**Elements**:
- Hotel name input (text)
- City input (text)
- "Begin Analysis" button
- Inactive state: pulse-glow, float, shimmer animations
- Active state: focus effects

**Design**:
- Reuse Clarioo's hypnotic input animations
- Neobrutalism: thick borders, offset shadows
- Mobile-friendly touch targets

**Success Criteria**:
- Inputs draw attention and invite interaction
- Clear indication of what information is needed

---

### F-003: Value Proposition Visualization
**Priority**: Medium
**Phase**: 0 (Mock Data)
**Donor Component**: ArtifactVisualization.tsx

**Description**:
Visual demonstration of analysis flow: Input → AI Processing → Results.

**Elements**:
- Three-stage visualization
- Animated brain icon during "AI Processing"
- Rotating example outputs
- Click-to-see-more indicators

**Design**:
- Adapt donor's artifact visualization
- Neobrutalism card styling
- Auto-rotation every 4 seconds

**Success Criteria**:
- Users understand the process before starting
- Builds anticipation for AI analysis

---

### F-004: Social Proof & Trust Indicators
**Priority**: Low
**Phase**: 1 (Future)

**Description**:
Build trust with testimonials, hotel count, success metrics.

**Elements**:
- "X hotels analyzed" counter
- Sample results carousel
- "No credit card required" badge
- Privacy policy link

**Design**:
- Minimal, unobtrusive
- Consistent neobrutalism styling

**Success Criteria**:
- Reduces hesitation to start analysis
- Builds credibility

---

## Section 2: Hotel Identification (4 Features)

### F-005: Hotel Search & Identification
**Priority**: Critical
**Phase**: 0 (Mock Data) → Phase 1 (AI)
**Mock Data**: `hotelIdentification.json`

**Description**:
AI-powered hotel search that finds and identifies hotels based on name + city input.

**Phase 0 (Mock)**:
- Load mock hotel data from JSON
- Display after 2-second simulated delay
- Show single hotel result

**Phase 1 (AI)**:
- Search across Google Places, TripAdvisor, Booking.com
- Confidence scoring
- Multiple match handling

**Data Returned**:
- Full hotel name
- Website URL
- Complete address (formatted)
- Contact information
- Star rating and review counts
- Coordinates
- Hotel images (3-5 photos)

**Success Criteria**:
- 95%+ accuracy in hotel identification (Phase 1)
- Users confirm correct hotel on first try

---

### F-006: Hotel Confirmation Card
**Priority**: Critical
**Phase**: 0 (Mock Data)
**Donor Component**: Modal patterns, Card layouts

**Description**:
Displays identified hotel information for user confirmation before analysis.

**Elements**:
- Hotel full name (prominent)
- Website URL (clickable link)
- Complete address
- Two action buttons:
  - "Yes, this is my hotel" (primary CTA)
  - "Not my hotel" (secondary)
- Confidence score (if <100%)
- Alternative hotels (if applicable)

**Design**:
- Large card with neobrutalist border and shadow
- Bold typography for hotel name
- High-contrast CTAs

**Interaction**:
- "Yes" → Proceeds to category identification
- "Not my hotel" → Clears results, returns to input

**Success Criteria**:
- Clear, unambiguous confirmation
- Easy to verify correctness

---

### F-007: Alternative Hotel Selection
**Priority**: Medium
**Phase**: 0 (Mock Data) → Phase 1 (AI)

**Description**:
If multiple hotels match search, allow user to select correct one.

**Elements**:
- List of 2-4 alternative hotels
- Each shows: name, address, confidence score
- Click to select
- "None of these" option to retry search

**Design**:
- Stacked cards with hover effects
- Clearly labeled with confidence percentages

**Success Criteria**:
- Users can easily identify their hotel from alternatives
- Reduces false positives

---

### F-008: Search Retry & Correction
**Priority**: Medium
**Phase**: 0 (Mock Data)

**Description**:
Allow users to modify search if wrong hotel is identified.

**Elements**:
- "Not my hotel" clears results
- Input fields remain visible with previous values
- User can edit and re-submit
- No page reload

**Interaction**:
- Smooth transition back to input state
- Highlight input fields to draw attention
- "Try again" encouragement message

**Success Criteria**:
- Frustration-free retry experience
- Users successfully find correct hotel on retry

---

## Section 3: Category Discovery (5 Features)

### F-009: AI Category Identification
**Priority**: Critical
**Phase**: 0 (Mock Data) → Phase 1 (AI)
**Status**: ✅ Complete (Mock Data Implementation)
**Mock Data**: `categoryIdentification.json`
**Implementation**: `src/services/categoryService.ts`, `src/types/category.types.ts`

**Description**:
AI analyzes hotel's online presence and identifies competitive category.

**Categories** (20+ supported):
- Conference Hotel
- Boutique Hotel
- Business Hotel
- Luxury Hotel
- Budget/Economy Hotel
- Resort
- Bed & Breakfast
- Extended Stay
- Airport Hotel
- Casino Hotel
- Spa & Wellness
- Family Hotel
- Pet-Friendly Hotel
- Historic Hotel
- Eco-Friendly Hotel
- ...and more

**Phase 0 (Mock)**:
- Load category from JSON
- Display after 3-second loading animation
- Show "Conference Hotel" example

**Phase 1 (AI)**:
- Analyze 10+ sources (Google, TripAdvisor, Booking.com, OTAs, hotel website)
- NLP classification
- Confidence scoring

**Data Returned**:
- Identified category (name + description)
- Confidence score (0-100%)
- Reasoning for selection
- 3-5 evidence links with excerpts
- Alternative categories (lower confidence)

**Success Criteria**:
- 85%+ users agree with identified category
- Evidence is convincing

---

### F-010: Category Evidence Display
**Priority**: High
**Phase**: 0 (Mock Data)
**Status**: ✅ Complete
**Donor Component**: Card layouts, accordion patterns
**Implementation**: `src/components/category/EvidenceCardGrid.tsx`

**Description**:
Show evidence proving how hotel is categorized across the web.

**Elements**:
- 3-5 evidence cards
- Each card shows:
  - Source name (TripAdvisor, Booking.com, etc.)
  - Clickable URL
  - Relevant excerpt/quote
  - Confidence score for this source
  - Date of analysis

**Design**:
- Evidence cards in vertical stack or grid
- Neobrutalist styling with shadows
- Clickable links open in new tab

**Interaction**:
- Click to expand full excerpt
- Hover to preview

**Success Criteria**:
- Users click through to verify sources
- Evidence builds trust in analysis

---

### F-011: Category Mismatch Messaging
**Priority**: High
**Phase**: 0 (Mock Data)
**Status**: ✅ Complete
**Implementation**: `src/components/category/CategoryMismatchMessage.tsx`

**Description**:
Empathetic messaging if hotel owner disagrees with categorization.

**Message**:
"If you believe your hotel doesn't belong to this category, that's not a problem with your hotel — it's a problem with how it's depicted online. This is exactly what we help fix."

**Design**:
- Prominent callout box
- Warm, reassuring tone
- Placed near category identification
- Icon: lightbulb or insight symbol

**Purpose**:
- Reframe categorization as opportunity, not criticism
- Set positive tone for rest of analysis

**Success Criteria**:
- Users feel understood, not judged
- Reduces defensive reactions

---

### F-012: Loading Animation During Analysis
**Priority**: Medium
**Phase**: 0 (Mock Data)
**Status**: ✅ Complete
**Donor Component**: ProjectCreationAnimation.tsx, animated brain
**Implementation**: `src/components/category/CategoryLoadingAnimation.tsx`

**Description**:
Engaging animation while AI analyzes hotel category.

**Elements**:
- Animated brain or processing icon
- Progress text: "Analyzing your hotel across 10+ sources..."
- Optional: progress bar or step indicator
- 3-5 second duration (mock), 30-60s real (Phase 1)

**Design**:
- Reuse donor's AI processing animations
- Smooth, professional appearance
- No generic spinners

**Success Criteria**:
- Users stay engaged during wait
- Perceived wait time reduced

---

### F-013: Alternative Category Suggestions
**Priority**: Low
**Phase**: 1 (AI Integration)

**Description**:
Show other possible categories with lower confidence scores.

**Elements**:
- "Other possible categories" section
- 2-3 alternatives with confidence scores
- Brief explanation why each is plausible
- Allow user to override selection

**Use Case**:
- Hotel straddles multiple categories (e.g., "Boutique + Spa")
- User can choose which angle to emphasize

**Success Criteria**:
- Provides context for ambiguous cases
- Allows user control over categorization

---

## Section 4: Criteria Management (6 Features)

### F-014: Category-Specific Criteria Generation
**Priority**: Critical
**Phase**: 0 (Mock Data) → Phase 1 (AI)
**Status**: ✅ Complete (Mock Data Implementation)
**Mock Data**: `criteriaByCategory.json`
**Implementation**: `src/services/criteriaService.ts`, `src/types/criteria.types.ts`

**Description**:
Generate 15-20 evaluation criteria specific to identified hotel category.

**Criteria Structure**:
Each criterion includes:
- Unique ID
- Name (concise)
- Description (detailed)
- Importance level (high/medium/low)
- Importance score (1-10)
- Category grouping (facilities/services/technology/location/amenities)
- Reasoning why it matters for this category

**Example**: Conference Hotel criterion
```
Name: "High-Speed Internet"
Description: "Reliable, high-bandwidth WiFi throughout meeting spaces"
Importance: High (score: 10)
Category: Technology
Reasoning: "Non-negotiable for business travelers and virtual/hybrid events"
```

**Phase 0 (Mock)**:
- Load criteria from JSON
- Display 15 pre-defined criteria for "Conference Hotel"

**Phase 1 (AI)**:
- AI generates criteria dynamically per category
- Learns from successful hotels in that category
- Adapts importance based on hotel size, location, price point

**Success Criteria**:
- Criteria feel relevant and actionable
- Importance levels make sense to users

---

### F-015: Criteria Display & Organization
**Priority**: High
**Phase**: 0 (Mock Data)
**Status**: ✅ Complete
**Donor Component**: AccordionSection.tsx, CriterionCard.tsx
**Implementation**: `src/components/criteria/CriteriaAccordion.tsx`, `src/components/criteria/CriterionCard.tsx`

**Description**:
Display criteria in organized, scannable format.

**Layout Options**:
1. Accordion grouped by importance (High / Medium / Low)
2. Card grid with filtering
3. List view with visual importance indicators

**Elements Per Criterion**:
- Criterion name (bold)
- Description (expandable)
- Importance indicator (signal bars or stars)
- Category tag (facilities, services, etc.)

**Design**:
- Reuse donor's accordion pattern
- Neobrutalist cards with borders
- Color-coding by importance:
  - High: Red/orange accent
  - Medium: Yellow accent
  - Low: Gray accent

**Interaction**:
- Click to expand/collapse details
- Smooth animations

**Success Criteria**:
- Users can quickly scan all criteria
- Easy to identify high-priority items

---

### F-016: Criteria Modification Chat
**Priority**: High
**Phase**: 0 (Mock Data) → Phase 1 (AI)
**Donor Component**: Chat interface from CriterionEditSidebar.tsx

**Description**:
Natural language chat interface to modify criteria before evaluation.

**Capabilities**:
- Add new criterion: "Add 'pet-friendly rooms' as high importance"
- Remove criterion: "Remove 'fitness center' - we don't have one"
- Change importance: "Make 'parking' high importance instead of medium"
- Modify description: "Update 'conference rooms' to mention our theater-style setup"

**Phase 0 (Mock)**:
- Display chat UI
- Show example interactions
- Manually update criteria list (no real processing)

**Phase 1 (AI)**:
- NLP understanding of requests
- Real-time criteria updates
- Validation of changes

**Design**:
- Reuse donor's chat interface styling
- Message bubbles with neobrutalist borders
- Input field at bottom

**Success Criteria**:
- Users understand they can customize
- Chat feels intuitive, not clunky

---

### F-017: Importance Level Adjustment
**Priority**: Medium
**Phase**: 0 (Mock Data)
**Status**: ✅ Complete (Visual indicators implemented)
**Donor Component**: Swipe gestures from SP_014
**Implementation**: `src/components/criteria/ImportanceLevelBadge.tsx`

**Description**:
Visual controls to adjust criterion importance.

**Interaction Options**:
1. Drag-and-drop between importance groups
2. Dropdown selector (High/Medium/Low)
3. Swipe gestures (mobile) - reuse from donor

**Design**:
- Visual feedback during adjustment
- Smooth animations
- Undo capability

**Success Criteria**:
- Intuitive importance adjustment
- Works well on mobile and desktop

---

### F-018: Custom Criterion Addition
**Priority**: Medium
**Phase**: 1 (AI Integration)

**Description**:
Allow users to add criteria not included by default.

**Interaction**:
- "Add Custom Criterion" button
- Modal with fields:
  - Name
  - Description
  - Importance level
  - (Optional) Provide example or reference URL

**Validation**:
- Check for duplicates
- Ensure criterion is evaluable (has online evidence)

**Success Criteria**:
- Users can add niche criteria specific to their hotel
- Custom criteria are evaluated like default ones

---

### F-019: Criteria Export to PDF
**Priority**: High
**Phase**: 0 (Mock Data)
**Status**: ✅ Complete (Phase 0: Placeholder button)
**Donor Component**: Export functionality from SP_014 (ShareDialog)
**Implementation**: `src/components/criteria/PDFExportButton.tsx`

**Description**:
Export criteria list as formatted PDF for team review.

**PDF Contents**:
- Hotel name and category
- Export date
- All criteria with descriptions
- Importance levels (visual indicators)
- Organized by importance

**Design**:
- Professional formatting
- Printable layout
- Guestlove.me branding (subtle)

**Interaction**:
- "Export to PDF" button below criteria list
- Downloads immediately (no email required)

**Success Criteria**:
- PDF is shareable and readable
- Includes all relevant information

---

## Section 5: Evaluation Matrix (5 Features)

### F-020: Criteria Evaluation Matrix
**Priority**: Critical
**Phase**: 0 (Mock Data) → Phase 1 (AI)
**Status**: ✅ Complete (Mock Data Implementation)
**Mock Data**: `criteriaEvaluation.json`
**Implementation**: `src/services/evaluationService.ts`, `src/types/evaluation.types.ts`, `src/components/evaluation/EvaluationGrid.tsx`

**Description**:
AI evaluates hotel performance on each criterion with 4-level assessment.

**Assessment Levels**:
1. ⭐ Great (score: 4) - Excellently addressed online
2. ✓ OK (score: 3) - Present but could be improved
3. ⚠ Needs Improvement (score: 2) - Weak or unclear
4. ? No Evidence Found (score: 1) - Not mentioned online

**Phase 0 (Mock)**:
- Load evaluations from JSON
- Display 15 assessments for example hotel
- Show distribution: 7 Great, 4 OK, 3 Needs Improvement, 1 No Evidence

**Phase 1 (AI)**:
- Web search for each criterion
- NLP analysis of hotel's online presence
- Evidence gathering with source links
- Synthesis and reasoning for each rating

**Display**:
- Matrix/grid layout
- Criterion name + icon (⭐/✓/⚠/?)
- Click to expand details

**Success Criteria**:
- Users trust the assessments
- Quick visual scan shows strengths/weaknesses

---

### F-021: Evidence-Based Assessment Details
**Priority**: High
**Phase**: 0 (Mock Data)
**Status**: ✅ Complete
**Implementation**: `src/components/evaluation/AssessmentDetailModal.tsx`, `src/components/evaluation/AssessmentCard.tsx`

**Description**:
Detailed view for each assessment showing evidence and reasoning.

**Elements Per Assessment**:
- Assessment level and icon
- Summary statement (2-3 sentences)
- Evidence sources (2-4 links):
  - Source name (TripAdvisor, hotel website, etc.)
  - Clickable URL
  - Relevant excerpt
  - Confidence score
- Synthesis: Why this rating was given

**Example**:
```
⭐ Great: High-Speed Internet
Summary: "Hotel website clearly advertises 1 Gbps fiber internet"
Evidence:
- Website homepage: "Lightning-fast 1 Gbps fiber internet in all rooms"
- TripAdvisor review: "Internet speed was incredible for video calls"
Synthesis: "Strong evidence of high-speed internet prominently featured"
```

**Design**:
- Expandable accordion or modal
- Evidence cards with neobrutalist styling
- Clickable links in new tab

**Success Criteria**:
- Users understand reasoning for each rating
- Evidence is verifiable

---

### F-022: Overall Performance Summary
**Priority**: High
**Phase**: 0 (Mock Data)
**Status**: ✅ Complete
**Implementation**: `src/components/evaluation/PerformanceSummaryCard.tsx`

**Description**:
High-level summary of evaluation results.

**Elements**:
- Overall score (1-4 scale)
- Distribution chart:
  - X criteria rated Great
  - Y criteria rated OK
  - Z criteria rated Needs Improvement
  - W criteria with No Evidence
- Percentage breakdown
- Visual chart (bar or pie)

**Design**:
- Prominent summary card at top of page
- Color-coded by performance
- Easy-to-understand visualization

**Success Criteria**:
- Users grasp overall performance at a glance
- Motivates diving into details

---

### F-023: Evidence Link Navigation
**Priority**: Medium
**Phase**: 0 (Mock Data)

**Description**:
Seamless navigation to evidence sources.

**Interaction**:
- Click any evidence URL
- Opens in new tab
- (Optional) Highlights relevant text on destination page

**Edge Cases**:
- Paywalled sources: Show excerpt even if link is restricted
- Broken links: Show cached excerpt with "Link unavailable" note

**Success Criteria**:
- Easy verification of assessments
- Users trust the analysis more after checking sources

---

### F-024: Evaluation Filtering & Sorting
**Priority**: Low
**Phase**: 1 (Enhancement)

**Description**:
Filter and sort evaluation results.

**Options**:
- Filter by assessment level (show only ⚠ Needs Improvement)
- Filter by importance (show only High importance)
- Filter by category (show only "facilities" criteria)
- Sort by: importance, score, alphabetical

**Use Case**:
- Focus on areas needing improvement
- Prioritize high-importance gaps

**Success Criteria**:
- Users can focus on most relevant information
- Reduces information overload

---

## Section 6: Recommendations & Export (4 Features)

### F-025: Quick Wins Identification
**Priority**: Critical
**Phase**: 0 (Mock Data)
**Status**: ✅ Complete
**Implementation**: `src/components/recommendations/QuickWinsSection.tsx`, `src/components/recommendations/RecommendationCard.tsx`, `src/services/recommendationService.ts`

**Description**:
Prioritized list of high-impact, low-effort improvements.

**Criteria for Quick Wins**:
- High or Medium importance criterion
- Rated ⚠ Needs Improvement or ? No Evidence
- Low implementation effort (hours or days, not weeks)

**Display**:
- Section titled "Quick Wins"
- 3-5 recommendations
- Each shows:
  - Criterion name
  - Specific action (not vague advice)
  - Estimated impact (High/Medium)
  - Estimated effort (Low/Medium)
  - Example: "Add '1 Gbps fiber' to website homepage (30 min, High impact)"

**Design**:
- Card-based layout
- Visual indicators for impact/effort
- Action-oriented language

**Success Criteria**:
- Users implement at least one quick win within 1 week
- Recommendations are specific and actionable

---

### F-026: Long-Term Improvement Plan
**Priority**: High
**Phase**: 0 (Mock Data)
**Status**: ✅ Complete
**Implementation**: `src/components/recommendations/LongTermPlanSection.tsx`, `src/components/recommendations/RecommendationCard.tsx`, `src/services/recommendationService.ts`

**Description**:
Strategic recommendations requiring more time/resources.

**Criteria for Long-Term**:
- High importance criterion
- Rated ⚠ Needs Improvement or ? No Evidence
- Higher implementation effort (weeks or months)

**Display**:
- Section titled "Long-Term Improvements"
- 3-5 strategic recommendations
- Each shows:
  - Criterion name
  - Detailed action plan
  - Why it matters (ROI explanation)
  - Estimated timeline (weeks/months)
  - Example: "Professional photoshoot emphasizing unique boutique decor (4-6 weeks, transforms positioning)"

**Design**:
- More detailed than quick wins
- Timeline visualization
- ROI emphasis

**Success Criteria**:
- Users understand strategic value
- Can plan budget and resources

---

### F-027: Impact vs. Effort Matrix
**Priority**: Medium
**Phase**: 1 (Enhancement)

**Description**:
Visual matrix showing all recommendations by impact and effort.

**Layout**:
- 2x2 grid:
  - High Impact + Low Effort = Priority 1
  - High Impact + High Effort = Priority 2
  - Low Impact + Low Effort = Priority 3
  - Low Impact + High Effort = Avoid

**Interaction**:
- Drag recommendations to rearrange
- Click for details
- Export as image

**Success Criteria**:
- Clear prioritization framework
- Helps with decision-making

---

### F-028: Full Report Export
**Priority**: Medium
**Phase**: 1 (Enhancement)

**Description**:
Export complete analysis as PDF report.

**Report Contents**:
- Hotel information and category
- Evidence for categorization
- All criteria and evaluations
- Evidence links and excerpts
- Quick wins and long-term recommendations
- Guestlove.me branding

**Design**:
- Professional multi-page PDF
- Print-friendly
- Shareable with stakeholders

**Success Criteria**:
- Report is comprehensive yet readable
- Can be used for team meetings

---

## Feature Summary by Phase

### Phase 0: Visual Prototype with Mock Data (Current)
**Total**: 24 features
**Status**: In planning

**Core Features**:
- Landing page (4 features)
- Hotel identification (4 features)
- Category discovery (5 features)
- Criteria management (5 features)
- Evaluation matrix (4 features)
- Recommendations (2 features)

### Phase 1: AI Integration
**Additional**: 4 features
**Status**: Future

**Enhancements**:
- Real AI-powered search and analysis
- Dynamic criteria generation
- Actual web search and evidence gathering
- Smart chat interface

### Phase 2: Product Enhancements
**Additional**: 8+ features
**Status**: Future

**Advanced Features**:
- User authentication
- Project saving and history
- Progress tracking over time
- Team collaboration
- Advanced filtering and sorting
- Multi-property support

---

## Development Priority

### Must Have (Phase 0)
1. F-001: Hero Section
2. F-002: Animated Inputs
3. F-005: Hotel Identification
4. F-006: Confirmation Card
5. F-009: Category Identification
6. F-010: Evidence Display
7. F-014: Criteria Generation
8. F-015: Criteria Display
9. F-020: Evaluation Matrix
10. F-021: Assessment Details
11. F-025: Quick Wins

### Should Have (Phase 0)
12. F-003: Value Prop Visualization
13. F-011: Category Messaging
14. F-012: Loading Animation
15. F-016: Criteria Chat
16. F-019: PDF Export
17. F-022: Performance Summary
18. F-026: Long-Term Plan

### Nice to Have (Phase 1+)
- F-004: Social Proof
- F-007: Alternative Hotels
- F-013: Alternative Categories
- F-017: Importance Adjustment
- F-018: Custom Criteria
- F-024: Filtering & Sorting
- F-027: Impact/Effort Matrix
- F-028: Full Report Export

---

**Document Status**: Complete feature inventory
**Next Documents**: ARCHITECTURE.md, PROJECT_ROADMAP.md
**Dependencies**: VISION.md, USER_STORIES.md completed
