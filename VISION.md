# Guestlove.me — Product Vision

**Version**: 1.0.0
**Last Updated**: December 18, 2024
**Status**: Initial Vision - Phase 0 Planning
**Design System**: Neobrutalism (neobrutalism.dev)

---

## Executive Summary

Guestlove.me is an AI-powered hotel analysis platform that helps hotels improve their online presence, increase occupancy, and maximize revenue by identifying and fixing visibility gaps across the web.

**Core Promise**: Transform how your hotel appears online to attract more guests and improve occupancy.

**Target Market**: Independent hotels, small hotel chains, boutique properties struggling with online visibility.

**Unique Value**: AI-driven competitive analysis that shows exactly how guests perceive your hotel online and provides actionable improvement recommendations.

---

## The Problem

### Hotels Face Three Critical Challenges

1. **Visibility Problem** - Guests can't find you
   - Poor search rankings
   - Inconsistent information across platforms
   - Missing from key booking sites
   - Weak social media presence

2. **Value Proposition Problem** - Your story doesn't resonate
   - Generic hotel descriptions
   - Not positioned in the right category
   - Unique features buried or not highlighted
   - Missing emotional connection with target guests

3. **Value for Money Problem** - Perceived as overpriced
   - Not competitive in your actual segment
   - Compared to wrong competitors
   - Missing amenities guests expect in your price range
   - Reviews focus on problems, not strengths

### The Hidden Reality

Most hotels don't know **how they actually appear online** to potential guests. They might think they're a "luxury boutique hotel" but Google and booking sites categorize them as "mid-range business hotel." This mismatch costs bookings.

**Key Insight**: "If you believe your hotel doesn't belong to a category, that's not a problem with your hotel — it's a problem with how it's depicted online. This is exactly what we help fix."

---

## The Solution

### Guestlove.me Analysis Platform

An AI-powered system that scans the web, identifies your hotel's actual online positioning, evaluates performance against category-specific criteria, and provides actionable improvement recommendations.

### How It Works (6-Step Process)

```
Step 1: Hotel Identification
Enter hotel name + city → AI finds and confirms exact hotel

Step 2: Category Discovery
AI analyzes 20+ sources → Identifies competitive segment with evidence

Step 3: Criteria Generation
AI produces category-specific evaluation criteria (15-20 per category)

Step 4: Criteria Refinement
Chat interface allows customization of criteria and importance levels

Step 5: Competitive Evaluation
AI evaluates hotel against each criterion (⭐ Great / ✓ OK / ⚠ Needs Improvement / ? No Evidence)

Step 6: Action Plan
Receive prioritized recommendations (quick wins vs. long-term improvements)
```

---

## Three Pillars of Hotel Occupancy

### 1. Visibility (Can guests find you?)

**Evaluation Areas**:
- Search engine rankings for target keywords
- Presence on major booking platforms
- Social media visibility
- Review site coverage
- Local search optimization

**Example Criteria**:
- Google Maps listing completeness
- TripAdvisor ranking in local area
- Booking.com/Expedia presence
- Instagram follower count relative to competitors

### 2. Value Proposition (Does your story resonate?)

**Evaluation Areas**:
- Hotel category alignment across platforms
- Unique selling points highlighted
- Target guest persona clarity
- Emotional storytelling quality
- Photo and visual content quality

**Example Criteria**:
- Consistency of category across 10+ platforms
- Unique amenities prominently featured
- Professional photography quality
- Compelling "About Us" story

### 3. Value for Money (Competitive positioning)

**Evaluation Areas**:
- Price comparison within actual category
- Amenities vs. competitors
- Review sentiment analysis
- Guest expectations vs. delivery
- Perceived value indicators

**Example Criteria**:
- Price competitiveness in identified segment
- Amenity parity with similar hotels
- Review ratings vs. category average
- Value-for-money review mentions

---

## Product Features

### Core Features (Phase 0 - Mock Data)

#### F-001: Hotel Search & Identification
- Input: Hotel name + city
- AI searches across multiple sources
- Returns: Full name, address, website, ratings
- Confidence scoring with alternatives
- Manual correction if wrong match

#### F-002: Competitive Category Identification
- 20+ predefined hotel categories
- AI analyzes hotel presence across web
- Returns identified category with 3-5 evidence links
- Shows reasoning and confidence score
- Alternative categories with lower confidence

#### F-003: Category-Specific Criteria Generation
- 15-20 criteria per hotel category
- Each criterion has:
  - Name and detailed description
  - Importance level (high/medium/low)
  - Category grouping (facilities/services/technology/etc.)
  - Reasoning for relevance

#### F-004: Criteria Modification Chat
- Chat interface for criteria refinement
- Modify existing criteria
- Add custom criteria
- Adjust importance levels
- Natural language interaction

#### F-005: PDF Export
- Export criteria list as formatted PDF
- Include hotel details and category
- Show importance levels visually
- Shareable with team

#### F-006: Criteria Evaluation Matrix
- Four-level assessment: ⭐ / ✓ / ⚠ / ?
- Evidence-based ratings with source links
- Synthesis explaining each assessment
- Overall score and distribution
- Quick win recommendations
- Long-term improvement plan

### Visual Design Features

#### Neobrutalism Design System
- **Bold borders**: 2-4px black borders on all cards and inputs
- **High contrast**: Black text on white/colored backgrounds
- **Brutalist shadows**: Offset shadows (8px down, 8px right)
- **Blocky buttons**: Rectangular, high-contrast CTAs
- **Sans-serif fonts**: Bold, readable typography
- **Bright accent colors**: High-saturation highlights

#### Key UI Components (from Donor)
- Hero section with gradient text (reuse from Clarioo)
- Animated input fields (pulse, float, shimmer effects)
- Loading animations during AI processing
- Modal confirmations for hotel identity
- Accordion for criteria organization
- Card-based evaluation matrix
- Chat interface for modifications

---

## User Personas

### Primary Persona: Independent Hotel Owner/Manager

**Profile**:
- Name: Sarah Thompson
- Role: Owner/Manager of boutique hotel (25-50 rooms)
- Age: 40-55
- Tech Savvy: Moderate
- Pain: Occupancy down 15% year-over-year, doesn't know why

**Goals**:
- Increase direct bookings
- Improve online visibility
- Understand competitive positioning
- Identify quick wins to boost occupancy

**Frustrations**:
- Too many platforms to manage
- Conflicting advice from consultants
- Limited marketing budget
- Can't measure what's working

### Secondary Persona: Small Chain Director

**Profile**:
- Name: Michael Chen
- Role: Director of Marketing for 5-property chain
- Age: 35-45
- Tech Savvy: High
- Pain: Inconsistent performance across properties

**Goals**:
- Standardize online presence
- Benchmark properties against each other
- Identify best practices to replicate
- Justify marketing spend with data

---

## Success Metrics

### User Success Indicators
- Hotel category correctly identified (user confirms)
- 3+ actionable recommendations provided
- Quick wins can be implemented in <1 week
- Evidence links help user understand ratings
- User exports criteria for team review

### Business Metrics (Future)
- Hotels completing full analysis
- Average session duration (target: 15-20 minutes)
- Return visits for progress tracking
- PDF exports (engagement indicator)
- Upgrade to paid features (Phase 2+)

---

## Technical Approach

### Phase 0: Visual Prototype with Mock Data (Current)

**Goal**: Build complete UI/UX with mock AI responses

**Tech Stack**:
- Frontend: React 18+ with TypeScript
- Styling: Tailwind CSS with Neobrutalism components
- Animations: Framer Motion (reuse from donor)
- Data: JSON mock files in `src/data/mock/`
- State: React Context or Zustand

**Donor Codebase Reuse**:
- Landing page hero and animations
- Input field interactions
- Loading animations
- Modal patterns
- Accordion components
- Chat interface structure
- Card layouts

**No Backend Required**: All data flows use JSON imports

### Phase 1: n8n AI Integration (Future)

**Goal**: Replace mock data with real AI analysis

**AI Workflows**:
1. Hotel identification (60s timeout)
2. Category identification with evidence (120s timeout)
3. Criteria generation (90s timeout)
4. Criteria evaluation with web search (180s timeout)

**AI Models**:
- GPT-4 for reasoning and synthesis
- Perplexity for web search and evidence gathering

**Data Persistence**: localStorage (no database initially)

### Phase 2: Backend & Features (Future)

**Enhancements**:
- User authentication
- Project saving and history
- Progress tracking over time
- Competitor comparison
- Team collaboration
- Premium features

---

## Competitive Positioning

### Direct Competitors
- **ReviewPro**: Focus on review management, not positioning analysis
- **TrustYou**: Guest feedback aggregation, expensive for small hotels
- **Revinate**: Email marketing focus, limited competitive analysis

### Indirect Competitors
- SEO agencies (generic, not hotel-specific)
- OTA management tools (don't address brand positioning)
- Manual consultants (expensive, slow, not data-driven)

### Guestlove.me Advantage
1. **AI-powered**: Fast, consistent analysis vs. manual consulting
2. **Evidence-based**: Shows exact sources and quotes
3. **Actionable**: Prioritized quick wins vs. vague recommendations
4. **Affordable**: SaaS pricing vs. $5k+ consulting projects
5. **Hotel-specific**: Deep understanding of hotel categories and criteria

---

## Development Roadmap

### Phase 0: Visual Prototype (4-6 weeks)
- **Sprint 1-2**: Landing page and hotel identification flow
- **Sprint 3-4**: Category identification and criteria display
- **Sprint 5-6**: Chat interface and evaluation matrix
- **Deliverable**: Fully functional UI with mock data

### Phase 1: AI Integration (6-8 weeks)
- **Sprint 7-8**: n8n webhook infrastructure
- **Sprint 9-10**: Hotel and category identification AI
- **Sprint 11-12**: Criteria generation and evaluation AI
- **Deliverable**: Real AI-powered analysis

### Phase 2: Product Polish (4-6 weeks)
- **Sprint 13-14**: User authentication and project saving
- **Sprint 15-16**: Progress tracking and recommendations engine
- **Sprint 17-18**: Team features and export options
- **Deliverable**: Production-ready MVP

### Phase 3: Growth & Scale (Ongoing)
- Advanced analytics
- Multi-property support
- API for integrations
- White-label options

---

## Design Principles

### 1. Transparency
Show evidence, sources, and reasoning for every assessment. Hotel owners need to understand **why** they got specific ratings.

### 2. Actionability
Every insight must lead to a clear action. No vague "improve your online presence" — specific "add WiFi speed to your website homepage."

### 3. Empathy
Acknowledge that categorization problems are **not the hotel's fault**. It's about how they're depicted online, which we help fix.

### 4. Simplicity
Complex analysis presented simply. Hotel owners aren't digital marketers — avoid jargon, use plain language.

### 5. Speed
Fast analysis (2-3 minutes total) keeps users engaged. Progressive loading shows analysis happening in real-time.

---

## Future Vision (18-24 Months)

### Guestlove.me Platform Evolution

**Today**: One-time analysis tool
**Tomorrow**: Ongoing optimization platform

**Planned Features**:
- Monthly re-analysis to track progress
- Automated monitoring of review sites
- Competitor tracking and alerts
- Implementation assistance (connect to vendors)
- Success stories and benchmarking
- Hotel community and peer learning

**Business Model**:
- Free: Single analysis, limited criteria
- Pro ($49/month): Unlimited analyses, all criteria, progress tracking
- Team ($149/month): Multi-property, team collaboration, API access
- Enterprise: Custom pricing for chains

---

## Key Assumptions to Validate

### Phase 0 Validation Goals
1. **Problem resonates**: Hotel owners recognize visibility issues
2. **Category identification is valuable**: Seeing evidence of miscategorization is enlightening
3. **Criteria make sense**: Category-specific criteria feel relevant and actionable
4. **Recommendations are clear**: Quick wins vs. long-term is helpful framework
5. **Design is approachable**: Neobrutalism appeals to target audience

### Success Criteria
- 10+ hotel owners complete full mock analysis
- 80%+ agree category identification is accurate
- 5+ pieces of qualitative feedback on criteria relevance
- Users understand evaluation matrix without explanation

---

## Conclusion

Guestlove.me addresses a real problem facing independent hotels: **they don't know how they actually appear online to potential guests**. By providing AI-powered, evidence-based analysis with actionable recommendations, we help hotels improve visibility, align their value proposition, and compete effectively on value.

**Phase 0 Focus**: Build beautiful, intuitive UI with mock data to validate user experience and information architecture.

**Next Steps**: Create detailed user stories, feature specifications, and sprint plans to bring this vision to life.

---

**Document Status**: Foundation for all subsequent planning
**Next Documents**: USER_STORIES.md, FEATURE_LIST.md, ARCHITECTURE.md
**Approval**: Ready for review and refinement
