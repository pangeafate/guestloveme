# Guestlove.me — Design Document

## Overview

Guestlove.me is a hotel analysis service that evaluates how a hotel appears online and identifies improvement opportunities across visibility, value proposition, and value for money.

**Design system:** Neobrutalism (components, styling, fonts from neobrutalism.dev)

**Technical approach:** Modify existing donor codebase, reusing visuals and animations where applicable.

---

## Page Structure

### Section 1: Hero

**Title:** "Guestlove.me will improve your hotel occupancy and services utilization."

**Subtitle:** "We scan your niche and identify easy wins that attract guests."

---

### Section 2: How It Works

Three pillars of occupancy displayed as cards or columns:

1. **Visibility** — Can guests find you?
2. **Value Proposition** — Does your story resonate with guests?
3. **Value for Money** — How do you compare to competition in guests' eyes?

---

### Section 3: Hotel Input

**Input fields:**
- Hotel name (text)
- City (text)

**Button:** "Begin Analysis"

**Behavior on submit:**
- System searches for the hotel
- Displays confirmation card below input with:
    - Hotel full name
    - Website URL
    - Exact address

**User actions:**
- "Yes, this is my hotel" → Proceeds to next stage
- "Not my hotel" → Clears results, highlights input field for correction

---

### Section 4: Category Identification

Once hotel is confirmed, system identifies which segment the hotel competes in.

**Hotel categories:** 20+ predefined categories (e.g., boutique hotel, conference hotel, resort, business hotel, budget hotel, luxury hotel, etc.)

Each category has its own set of competition criteria.

**Display elements:**
- Identified category name
- Explanation that this is how the hotel currently appears online
- 3-5 evidence links (sources where hotel is described as this category)

**Important notice to user:** "If you believe your hotel doesn't belong to this category, that's not a problem with your hotel — it's a problem with how it's depicted online. This is exactly what we help fix."

**Loading state:** Use existing animation from donor codebase during search.

---

### Section 5: Criteria List

Each hotel category has a set of criteria. Each criterion includes:
- Name
- Description
- Importance level (specific to this hotel category)

**Example:** For a conference hotel, a criterion might be "Large conference rooms with equipment available for rent" with high importance.

**Chat interface:** Between category identification and criteria list, include a chat component where user can:
- Modify existing criteria
- Add new criteria
- Change importance ratings

**Export button:** Below criteria list, button to export criteria as PDF.

**Proceed button:** "Proceed to Criteria Evaluation"

---

### Section 6: Criteria Evaluation Matrix

Matrix showing how the hotel meets each criterion.

**Four evaluation levels:**
| Icon | Meaning |
|------|---------|
| ⭐ Star | Great |
| ✓ Check | OK |
| ⚠ Exclamation | Needs improvement |
| ? Question mark | No evidence found |

Display as a table or card grid with criterion name and corresponding evaluation icon.

---

## User Flow Summary

```
Landing Page
    ↓
Enter hotel name + city
    ↓
Confirm hotel identity (name, website, address)
    ↓
[Animation while analyzing]
    ↓
Category identified + evidence links
    ↓
Review/modify criteria via chat
    ↓
Export criteria (PDF)
    ↓
Proceed to evaluation
    ↓
View evaluation matrix (star/check/exclamation/question)
```

---

## Technical Notes

- Donor codebase provides existing animations and visual components
- Apply neobrutalism styling throughout (bold borders, shadows, high contrast)
- Project is saved after hotel confirmation
- All sections load progressively as analysis completes