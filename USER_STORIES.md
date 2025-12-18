# Guestlove.me — User Stories

**Version**: 1.0.0
**Last Updated**: December 18, 2024
**Status**: Phase 0 - Initial User Stories
**Target Users**: Independent hotel owners, small chain managers, boutique property operators

---

## User Personas

### Primary Persona: Sarah - Independent Boutique Hotel Owner

**Demographics**:
- Age: 48
- Role: Owner/General Manager
- Property: 32-room boutique hotel in Portland, OR
- Years in industry: 12 years
- Tech comfort: Moderate (uses smartphone, basic software)

**Context**:
- Occupancy down from 78% to 63% over 2 years
- Increased competition from new Airbnb listings
- Limited marketing budget ($2,000/month)
- Small team (8 employees, no dedicated marketer)

**Goals**:
- Understand why bookings are declining
- Find quick wins to improve online presence
- Justify marketing spend with data
- Compete with larger chains on visibility

**Pain Points**:
- Overwhelmed by advice from different sources
- Can't tell if hotel is positioned correctly online
- Doesn't know what guests see when searching
- Limited time to research competitors

**Quote**: "I know my hotel is special, but I don't think that's coming through online. I just don't know where to start fixing it."

---

### Secondary Persona: Michael - Small Chain Marketing Director

**Demographics**:
- Age: 39
- Role: Director of Marketing
- Properties: 5 boutique hotels across California
- Years in industry: 8 years
- Tech comfort: High (uses analytics, marketing tools)

**Context**:
- Properties performing inconsistently (60-85% occupancy)
- Same brand, different online perceptions
- Wants to standardize approach
- Reports to ownership group quarterly

**Goals**:
- Benchmark properties against each other
- Identify best practices to replicate
- Demonstrate marketing ROI
- Improve lowest-performing properties

**Pain Points**:
- Manual competitive analysis is time-consuming
- Inconsistent online presence across properties
- Hard to prioritize improvements
- Needs data to justify budget requests

**Quote**: "Each property has unique challenges, but I need a systematic way to evaluate them all and show ownership what's working."

---

## User Stories by Feature Area

### 1. Hotel Identification & Confirmation

#### US-1.1: Enter Hotel Information
**As a** hotel owner
**I want to** quickly enter my hotel name and city
**So that** the system can find my hotel without complex registration

**Acceptance Criteria**:
- Two simple text inputs: hotel name, city
- "Begin Analysis" button prominently displayed
- No account creation required to start
- Mobile-friendly input fields

**UI Notes**: Use animated inputs from donor codebase with neobrutalism styling

---

#### US-1.2: Confirm Hotel Identity
**As a** hotel owner
**I want to** see exactly which hotel the system found
**So that** I can confirm it's analyzing the correct property

**Acceptance Criteria**:
- Display: Full hotel name, website URL, complete address
- Two clear actions: "Yes, this is my hotel" and "Not my hotel"
- Show confidence score if multiple hotels match
- List alternative hotels if applicable

**UI Notes**: Card-based confirmation with bold neobrutalist borders

---

#### US-1.3: Correct Wrong Match
**As a** hotel owner
**I want to** retry my search if the wrong hotel is identified
**So that** I can analyze the correct property

**Acceptance Criteria**:
- "Not my hotel" button clears results
- Input fields remain visible with previous text
- User can modify search terms
- System re-searches without page reload

---

### 2. Category Identification & Evidence

#### US-2.1: See How I'm Categorized Online
**Status**: ✅ Complete
**Implementation**: `src/components/category/CategoryDisplayCard.tsx`, `src/components/category/CategoryDiscoveryFlow.tsx`
**As a** hotel owner
**I want to** understand which category my hotel is placed in online
**So that** I know how guests perceive my property

**Acceptance Criteria**:
- ✅ Display identified category clearly (e.g., "Conference Hotel")
- ✅ Show confidence score (0-100%)
- ✅ Explain why this category was identified
- ✅ Loading animation during analysis (reuse donor animations)

**User Impact**: Sarah realizes her "boutique hotel" is listed as "business hotel" on most sites

---

#### US-2.2: View Evidence for Categorization
**Status**: ✅ Complete
**Implementation**: `src/components/category/EvidenceCardGrid.tsx`
**As a** hotel owner
**I want to** see proof of how I'm categorized across different platforms
**So that** I trust the analysis and understand the problem

**Acceptance Criteria**:
- ✅ Display 3-5 evidence links from major sources
- ✅ Show excerpt/quote from each source
- ✅ Links open in new tab
- ✅ Sources include: TripAdvisor, Booking.com, Google, hotel website, etc.

**UI Notes**: Evidence cards with neobrutalist shadows, clickable links

---

#### US-2.3: Understand Category Mismatch
**Status**: ✅ Complete
**Implementation**: `src/components/category/CategoryMismatchMessage.tsx`
**As a** hotel owner
**I want to** know if my categorization is a problem
**So that** I understand it's about online perception, not my actual hotel

**Acceptance Criteria**:
- ✅ Display reassuring message: "If you believe your hotel doesn't belong to this category, that's not a problem with your hotel — it's a problem with how it's depicted online. This is exactly what we help fix."
- ✅ Message appears prominently near category identification
- ✅ Empathetic tone, not accusatory

**User Impact**: Sarah feels relieved - it's not her fault, it's fixable

---

### 3. Criteria Generation & Review

#### US-3.1: See Category-Specific Criteria
**Status**: ✅ Complete
**Implementation**: `src/components/criteria/CriteriaManagementFlow.tsx`, `src/components/criteria/CriteriaAccordion.tsx`
**As a** hotel owner
**I want to** view evaluation criteria specific to my hotel category
**So that** I know what guests expect from hotels like mine

**Acceptance Criteria**:
- ✅ Display 15 criteria for conference hotel category
- ✅ Each criterion shows: name, description, importance level
- ✅ Group by category: Facilities, Services, Technology, etc.
- ✅ Visual importance indicators (color-coded badges)

**UI Notes**: Accordion layout from donor codebase, importance shown with signal strength bars

---

#### US-3.2: Understand Why Criteria Matter
**Status**: ✅ Complete
**Implementation**: `src/components/criteria/CriterionCard.tsx`
**As a** hotel owner
**I want to** know why each criterion is important for my category
**So that** I can prioritize which ones to focus on

**Acceptance Criteria**:
- ✅ Each criterion includes description explaining its importance
- ✅ Reasoning specific to hotel category (conference hotel)
- ✅ Importance score (1-10) visible on each criterion

**Example**: "Conference hotels need high-speed internet because business travelers rely on connectivity for work. Reviews specifically mention WiFi quality."

---

#### US-3.3: Modify Criteria via Chat
**As a** hotel owner
**I want to** adjust criteria to match my specific situation
**So that** the evaluation reflects what matters to my target guests

**Acceptance Criteria**:
- Chat interface between category and criteria list
- Can ask to: add criterion, remove criterion, change importance
- Natural language: "Add 'pet-friendly rooms' as high importance"
- Changes reflected immediately in criteria list

**UI Notes**: Reuse chat interface from donor's criteria refinement feature

---

#### US-3.4: Export Criteria for Team Review
**Status**: ✅ Complete (Phase 0: Placeholder button)
**Implementation**: `src/components/criteria/PDFExportButton.tsx`
**As a** hotel owner
**I want to** export criteria as PDF
**So that** I can share with my team before proceeding

**Acceptance Criteria**:
- ✅ "Export to PDF" button visible below criteria list
- ✅ Button UI implemented with neobrutalism styling
- ⏳ PDF generation (Phase 1: Full implementation with actual PDF)
- ✅ Phase 0: Shows alert explaining feature coming in Phase 1

**User Impact**: Michael exports criteria to share with property managers before evaluation

---

### 4. Criteria Evaluation & Results

#### US-4.1: View Evaluation Matrix
**Status**: ✅ Complete
**Implementation**: `src/components/evaluation/EvaluationGrid.tsx`, `src/components/evaluation/AssessmentCard.tsx`, `src/components/evaluation/AssessmentIcon.tsx`
**As a** hotel owner
**I want to** see how my hotel performs on each criterion
**So that** I know where we're strong and where we need improvement

**Acceptance Criteria**:
- ✅ Display matrix/grid of all criteria with assessments
- ✅ Four levels: ⭐ Great / ✓ OK / ⚠ Needs Improvement / ? No Evidence
- ✅ Icon-based for quick scanning
- ✅ Color-coded by assessment level

**UI Notes**: Card grid on desktop, scrollable list on mobile

---

#### US-4.2: Understand Each Assessment
**Status**: ✅ Complete
**Implementation**: `src/components/evaluation/AssessmentDetailModal.tsx`
**As a** hotel owner
**I want to** see why I received each rating
**So that** I understand what's working and what's not

**Acceptance Criteria**:
- ✅ Click any criterion to expand details
- ✅ Shows: assessment reasoning, evidence sources, excerpts
- ✅ 2-4 source links per criterion
- ✅ Clear synthesis explaining the rating

**Example**: "High-Speed Internet: ✓ OK - WiFi is mentioned but speed specifications are not prominently featured on your website or booking profiles."

---

#### US-4.3: Access Evidence Links
**Status**: ✅ Complete
**Implementation**: `src/components/evaluation/AssessmentDetailModal.tsx`
**As a** hotel owner
**I want to** visit the sources used for each assessment
**So that** I can verify the analysis and see exactly what guests see

**Acceptance Criteria**:
- ✅ Each assessment includes 1-4 clickable evidence links
- ✅ Links open in new tab
- ✅ Shows source name (TripAdvisor, Booking.com, etc.)
- ✅ Displays relevant excerpt from each source

**User Impact**: Sarah clicks through to see exactly where "business hotel" categorization comes from

---

#### US-4.4: See Overall Performance Summary
**Status**: ✅ Complete
**Implementation**: `src/components/evaluation/PerformanceSummaryCard.tsx`
**As a** hotel owner
**I want to** understand my overall score at a glance
**So that** I can quickly assess how well I'm positioned online

**Acceptance Criteria**:
- ✅ Display summary card with:
  - Overall score (1-4 scale)
  - Distribution: X Great, Y OK, Z Needs Improvement, W No Evidence
  - Percentage breakdown
- ✅ Visual chart showing distribution

**UI Notes**: Prominent summary card at top of evaluation page

---

### 5. Recommendations & Action Plan

#### US-5.1: Identify Quick Wins
**Status**: ✅ Complete
**Implementation**: `src/components/recommendations/QuickWinsSection.tsx`, `src/components/recommendations/RecommendationCard.tsx`, `src/services/recommendationService.ts`
**As a** hotel owner
**I want to** see improvements I can make quickly
**So that** I can start seeing results within days, not months

**Acceptance Criteria**:
- ✅ Separate section: "Quick Wins" (low effort, high impact)
- ✅ 3-5 prioritized recommendations
- ✅ Each shows: criterion, specific action, estimated impact
- ✅ Labeled by effort: Low / Medium / High

**Example**: "Add internet speed (e.g., '1 Gbps fiber') to your website homepage. Impact: High. Effort: Low (30 minutes)."

---

#### US-5.2: Plan Long-Term Improvements
**Status**: ✅ Complete
**Implementation**: `src/components/recommendations/LongTermPlanSection.tsx`, `src/components/recommendations/RecommendationCard.tsx`, `src/services/recommendationService.ts`
**As a** hotel owner
**I want to** understand bigger changes that will help over time
**So that** I can plan budget and resources

**Acceptance Criteria**:
- ✅ Section: "Long-Term Improvements"
- ✅ 3-5 strategic recommendations
- ✅ Each shows: criterion, detailed action, why it matters, estimated timeline

**Example**: "Create dedicated hybrid event technology page showcasing streaming capabilities. Impact: High. Timeline: 2-4 weeks."

---

#### US-5.3: Understand Impact vs. Effort
**As a** hotel owner
**I want to** see which improvements give the best ROI
**So that** I can prioritize with limited budget

**Acceptance Criteria**:
- Recommendations ranked by impact/effort ratio
- Visual indicator: High Impact + Low Effort = top priority
- Clear separation of quick wins vs. long-term investments

**User Impact**: Michael can justify budget by showing high-impact items first

---

### 6. General Experience

#### US-6.1: See Analysis Progress
**As a** hotel owner
**I want to** know the system is working during analysis
**So that** I don't think it's frozen or broken

**Acceptance Criteria**:
- Loading animation during AI processing
- Progress indicators showing current step
- Estimated time remaining (if >30 seconds)
- Engaging animation, not just spinner

**UI Notes**: Reuse animated brain or processing animation from donor codebase

---

#### US-6.2: Mobile-Friendly Experience
**As a** hotel owner
**I want to** complete the analysis on my phone
**So that** I can do this on-the-go, not just at my desk

**Acceptance Criteria**:
- Fully responsive design (mobile-first)
- Touch-friendly buttons and inputs
- Readable text without zooming
- Smooth scrolling and interactions

**User Impact**: Sarah does analysis from her phone while waiting at the airport

---

#### US-6.3: No Registration Barrier
**As a** hotel owner
**I want to** get results without creating an account
**So that** I can see value before committing

**Acceptance Criteria**:
- Complete analysis flow without login/signup
- No email capture until after value is demonstrated
- Optional: "Save results" requires email (Phase 1+)

**Rationale**: Reduce friction, prove value first

---

## User Journey Maps

### Sarah's Journey: Discovering the Problem

```
1. Arrives at Landing Page
   → Reads: "Improve your hotel occupancy"
   → Thinks: "That's exactly what I need"

2. Enters Hotel Info
   → Types: "Rose Garden Inn" + "Portland, OR"
   → Clicks: "Begin Analysis"
   → Sees loading animation

3. Confirms Hotel
   → Sees: Full name, address, website
   → Recognizes: "Yes, that's my hotel"
   → Clicks: "Yes, this is my hotel"

4. Discovers Categorization
   → Expected: "Boutique Hotel"
   → Actually: "Business Hotel"
   → Reads evidence from TripAdvisor, Booking.com
   → Realizes: "Oh no, we're being seen all wrong"

5. Reviews Criteria
   → Sees 15 criteria for "Business Hotel"
   → Thinks: "These don't match what we offer"
   → Uses chat to adjust criteria for boutique positioning

6. Views Evaluation
   → Sees: 3 ⭐, 5 ✓, 6 ⚠, 1 ?
   → Clicks through evidence links
   → Understands: Specific problems (no boutique messaging, wrong photos)

7. Gets Recommendations
   → Quick Win: "Update website hero to say 'boutique' not 'business'"
   → Quick Win: "Add 'boutique hotel' to Google Business profile"
   → Long-term: "Professional photoshoot emphasizing unique decor"

8. Takes Action
   → Exports PDF to share with staff
   → Starts implementing quick wins same day
   → Returns next month to see if categorization changed
```

**Outcome**: Sarah understands the problem and has clear next steps

---

### Michael's Journey: Benchmarking Properties

```
1. Analyzes First Property
   → Completes full analysis for Hotel A
   → Notes: Strong conference positioning, weak parking info

2. Analyzes Second Property
   → Completes analysis for Hotel B
   → Compares: Different category (Luxury), different weaknesses

3. Identifies Patterns
   → Realizes: Properties need category-specific approaches
   → Finds: Common weakness across all (hybrid event capabilities)

4. Creates Action Plan
   → Prioritizes: Add hybrid event pages to all 5 properties
   → Budgets: Professional photography for 2 underperforming hotels
   → Timeline: 90-day improvement plan

5. Reports to Ownership
   → Shows: Data-backed analysis for each property
   → Demonstrates: Clear ROI for marketing investments
   → Receives: Approval for increased budget
```

**Outcome**: Michael has systematic approach to improve all properties

---

## Success Criteria

### User Success Indicators

**Analysis Completion**:
- ✅ 80%+ users who start analysis complete all steps
- ✅ Average session time: 10-15 minutes (engaged, not confused)
- ✅ 70%+ confirm hotel identity on first try

**Understanding & Trust**:
- ✅ 85%+ agree category identification is accurate
- ✅ 90%+ understand evaluation matrix without help
- ✅ 75%+ click evidence links to verify assessments

**Action & Value**:
- ✅ 60%+ export PDF (indicates sharing/planning)
- ✅ 50%+ identify at least one quick win they'll implement
- ✅ 40%+ return to check progress (future feature)

---

## Phase 0 Validation Questions

### Questions to Answer with Mock Data Testing

1. **Problem Recognition**: Do hotel owners immediately understand the three pillars (Visibility, Value Proposition, Value for Money)?

2. **Category Insight**: Is seeing evidence of miscategorization a "lightbulb moment" for users?

3. **Criteria Relevance**: Do category-specific criteria feel accurate and actionable?

4. **Evidence Credibility**: Do source links and excerpts build trust in the analysis?

5. **Recommendations Clarity**: Can users immediately act on quick wins?

6. **UI Intuitiveness**: Can users navigate the full flow without instructions?

7. **Design Appeal**: Does neobrutalism resonate with target audience or feel too aggressive?

---

## Next Steps

1. **Validate with real hotel owners** (5-10 interviews with mock data)
2. **Refine criteria** based on feedback
3. **Prioritize features** for Phase 1 implementation
4. **Design detailed wireframes** for each user story

---

**Document Status**: Foundation for sprint planning
**Next Documents**: FEATURE_LIST.md, PROJECT_ROADMAP.md
**Dependencies**: VISION.md completed
