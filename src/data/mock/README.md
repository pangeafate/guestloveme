# Guestlove.me Mock Data

**Purpose**: Simulated AI responses for frontend development before n8n integration
**Phase**: Phase 0 - Frontend Development with Mock Data
**Future**: These JSON structures will match n8n webhook responses in Phase 1

---

## Mock Data Files

### 1. `hotelIdentification.json`
**Simulates**: Hotel search and identification result
**Use Case**: After user enters hotel name + city, system returns detailed hotel information

**Key Data**:
- Full hotel name, address, contact information
- Website URL and coordinates
- Star rating and review counts from multiple sources
- Confidence score for identification accuracy
- Alternative hotels if match is uncertain

**Frontend Integration**:
- Display confirmation card with hotel details
- Show "Yes, this is my hotel" / "Not my hotel" buttons
- If not confirmed, allow user to retry search

---

### 2. `categoryIdentification.json`
**Simulates**: Hotel category classification with evidence
**Use Case**: After hotel confirmation, AI identifies which segment the hotel competes in

**Key Data**:
- Identified category (e.g., "Conference Hotel")
- Confidence score (0-1) for classification
- 5 evidence links proving this categorization
- Alternative categories with lower confidence scores
- Reasoning for category selection

**Frontend Integration**:
- Display identified category with description
- Show 3-5 evidence links as proof
- Include disclaimer: "If you believe your hotel doesn't belong to this category, that's not a problem with your hotel — it's a problem with how it's depicted online"
- Loading animation during analysis

---

### 3. `criteriaByCategory.json`
**Simulates**: Category-specific evaluation criteria
**Use Case**: Generate criteria list based on identified hotel category

**Key Data**:
- 15 criteria per category with:
  - Name and description
  - Importance level (high/medium/low) with numerical score
  - Category grouping (facilities, services, technology, etc.)
  - Reasoning for why this criterion matters for this category

**Frontend Integration**:
- Display criteria in accordion or list format
- Group by importance level
- Allow editing via chat interface:
  - Modify criterion text
  - Adjust importance levels
  - Add custom criteria
  - Remove irrelevant criteria
- Export to PDF functionality

---

### 4. `criteriaEvaluation.json`
**Simulates**: How the hotel performs against each criterion
**Use Case**: Evaluation matrix showing hotel's online presence performance

**Key Data**:
- 4-level assessment for each criterion:
  - ⭐ Great (score: 4)
  - ✓ OK (score: 3)
  - ⚠ Needs Improvement (score: 2)
  - ? No Evidence Found (score: 1)
- Evidence links and excerpts for each assessment
- Synthesis explaining the rating
- Overall score and distribution summary
- Quick win recommendations
- Longer-term improvement suggestions

**Frontend Integration**:
- Display as matrix/grid with icons
- Each cell shows icon + criterion name
- Click to expand: show evidence, sources, synthesis
- Link to evidence URLs (open in new tab)
- Highlight quick wins and actionable recommendations

---

## Data Structure Philosophy

### Designed for n8n Migration
These JSON structures are designed to match the eventual n8n webhook responses exactly. When switching to real AI:

1. **Frontend code stays the same** - just swap data source
2. **Type safety** - TypeScript interfaces based on these structures
3. **Mock → n8n** - Replace `import mock from './mock/file.json'` with `fetch(n8nWebhookURL)`

### Evidence-Based Design
All assessments include:
- Source URLs (TripAdvisor, hotel website, Google, etc.)
- Excerpts from sources
- Confidence scores
- Synthesis explaining reasoning

This transparency helps hotel owners understand **why** they got specific ratings.

---

## Development Workflow

### Phase 0: Mock Data (Current)
```typescript
// Import mock data
import hotelData from '@/data/mock/hotelIdentification.json'

// Use directly in components
const { hotel } = hotelData
```

### Phase 1: n8n Integration (Future)
```typescript
// Call n8n webhook
const response = await fetch(n8nWebhookURL, {
  method: 'POST',
  body: JSON.stringify({ hotelName, city })
})

// Same data structure
const { hotel } = await response.json()
```

**No component changes needed** - just data source swap!

---

## Mock Data Limitations

### What Mock Data Can't Do
1. **No real-time search** - Fixed hotel examples
2. **No actual AI reasoning** - Pre-written analysis
3. **No personalization** - Same data for all users
4. **No chat modifications** - Criteria changes won't affect mock data

### Why This is OK for Phase 0
- **Rapid prototyping** - Build UI/UX quickly without waiting for AI
- **Visual verification** - See complete user journey end-to-end
- **Design iteration** - Test layouts, animations, flows
- **Type safety** - Define interfaces before backend exists

---

## Adding New Mock Data

### To add a new hotel category:

1. Create new criteria file: `criteriaByCategory_{category}.json`
2. Follow same structure as existing file
3. Adjust criteria to match category (e.g., "Luxury Hotel" needs different criteria than "Budget Hotel")

### To add more hotels:

1. Duplicate `hotelIdentification.json`
2. Change hotel details (name, address, etc.)
3. Update categoryIdentification to match hotel type
4. Generate appropriate criteria and evaluation

---

## TypeScript Types

**Location**: `src/types/`

Expected type files based on these JSON structures:
- `hotel.types.ts` - Hotel identification interfaces
- `category.types.ts` - Category identification interfaces
- `criteria.types.ts` - Criteria and evaluation interfaces

---

## Future: n8n Webhook Endpoints

When migrating to n8n, these endpoints will replace mock data:

| Mock File | n8n Endpoint | Timeout | AI Model |
|-----------|--------------|---------|----------|
| `hotelIdentification.json` | `/webhook/hotel-identification` | 60s | GPT-4 |
| `categoryIdentification.json` | `/webhook/category-identification` | 120s | GPT-4 + Perplexity |
| `criteriaByCategory.json` | `/webhook/criteria-generation` | 90s | GPT-4 |
| `criteriaEvaluation.json` | `/webhook/criteria-evaluation` | 180s | GPT-4 + Web Search |

---

**Last Updated**: December 18, 2024
**Status**: Phase 0 Mock Data for Guestlove.me
**Next Step**: Build frontend components using these mock structures
