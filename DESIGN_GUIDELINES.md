# Guestlove.me — Design Guidelines

**Version**: 1.0.0
**Last Updated**: December 18, 2024
**Design System**: Neobrutalism
**Reference**: https://www.neobrutalism.dev/
**Status**: Active Design Standards

---

## Executive Summary

Guestlove.me adopts the **neobrutalism design language** - a bold, geometric aesthetic that prioritizes strong visual hierarchy, high contrast, and intentional "rawness" over polished minimalism. This design system creates memorable, impactful interfaces that stand out and communicate clearly.

**Core Philosophy**: "Less is more with maximum impact" - rejecting subtle gradients and smooth effects in favor of bold, uncompromising geometry.

---

## Design Philosophy & Principles

### The Neobrutalism Ethos

Neobrutalism is "a mix of regular brutalism in web design and more modern typography, illustration, and animation standards" that "refuses the usual components of UX-UI design and embraces uncomfortable design elements."

**Key Characteristics**:
1. **Unapologetically Bold** - Components assert themselves through strong borders and shadows
2. **High Contrast** - Stark color combinations for maximum readability
3. **Geometric Precision** - Rectangular, blocky layouts with consistent borders
4. **Intentionally Raw** - Anti-smooth, deliberately unpolished aesthetic
5. **Substantial & Deliberate** - Every element feels weighted and purposeful

### Design Values

1. ✅ **Clarity over Subtlety** - Users should never wonder what is clickable
2. ✅ **Boldness over Refinement** - Strong visual statements create memorability
3. ✅ **Function over Decoration** - Every visual element serves a purpose
4. ✅ **Honesty over Polish** - Embrace the digital material (borders, shadows) rather than simulate physical materials
5. ✅ **Consistency over Variation** - Strict adherence to spacing, border, and shadow patterns

---

## Color System

### Base Palette

Neobrutalism uses a **limited, high-contrast palette** with strategic accent colors.

#### Primary Colors (Light Mode)

```css
/* Main Surfaces */
--main: #ffffff;                    /* Primary backgrounds */
--main-foreground: #000000;         /* Primary text */

/* Secondary Surfaces */
--secondary-background: #f5f5f5;    /* Input fields, nested cards */

/* Borders */
--border: #000000;                  /* Universal border color (2px) */

/* Accents */
--accent-yellow: #FFEB00;           /* Primary CTA accent */
--accent-pink: #FF6EC7;             /* Secondary accent */
--accent-blue: #00B8FF;             /* Tertiary accent */
--accent-lime: #CCFF00;             /* Highlight accent */
```

#### Dark Mode Variants

```css
/* Dark Mode Overrides */
--main: #000000;
--main-foreground: #ffffff;
--secondary-background: #1a1a1a;
--border: #ffffff;
```

**Implementation**:
```jsx
<div className="bg-main text-main-foreground dark:bg-black dark:text-white">
  Content
</div>
```

### Color Usage Rules

#### ✅ DO:
- Use **black borders everywhere** (light mode) or **white borders** (dark mode)
- Apply **high contrast** between text and backgrounds (minimum 7:1 ratio)
- Use **accent colors sparingly** for CTAs and important highlights
- Keep **background colors simple** (white, black, or single solid colors)

#### ❌ DON'T:
- Use gradients or color blending
- Apply low-contrast color combinations
- Use more than 2-3 colors in a single component
- Create subtle hover effects (be bold!)

### Color Application Guidelines

| Element Type | Light Mode | Dark Mode | Border |
|-------------|------------|-----------|--------|
| Primary Button | `bg-accent-yellow` | `bg-accent-yellow` | `border-2 border-black` |
| Secondary Button | `bg-white` | `bg-black` | `border-2 border-black` |
| Card | `bg-white` | `bg-black` | `border-2 border-black` |
| Input Field | `bg-secondary-background` | `bg-gray-900` | `border-2 border-black` |
| Danger/Alert | `bg-accent-pink` | `bg-accent-pink` | `border-2 border-black` |

---

## Typography

### Font System

**Font Families**:
```css
--font-heading: 'Space Grotesk', -apple-system, sans-serif;
--font-base: 'Inter', -apple-system, sans-serif;
```

**Alternative Recommendations**:
- Heading: Space Grotesk, Archivo Black, Manrope Bold, Work Sans Bold
- Body: Inter, DM Sans, Outfit, Manrope Regular

### Type Scale (Mobile First)

```css
/* H1 - Page Titles */
.prose-h1 {
  font-size: 2rem;        /* 32px mobile */
  line-height: 1.2;
  font-weight: 700;
  font-family: var(--font-heading);
}
@media (min-width: 768px) {
  .prose-h1 { font-size: 3rem; }   /* 48px tablet */
}
@media (min-width: 1280px) {
  .prose-h1 { font-size: 4rem; }   /* 64px desktop */
}

/* H2 - Section Titles */
.prose-h2 {
  font-size: 1.75rem;     /* 28px mobile */
  line-height: 1.3;
  font-weight: 700;
  font-family: var(--font-heading);
}
@media (min-width: 768px) {
  .prose-h2 { font-size: 2.25rem; } /* 36px tablet+ */
}

/* H3 - Subsection Titles */
.prose-h3 {
  font-size: 1.5rem;      /* 24px mobile */
  line-height: 1.4;
  font-weight: 600;
  font-family: var(--font-heading);
}

/* Body Text */
.text-base {
  font-size: 1rem;        /* 16px */
  line-height: 1.6;
  font-weight: 400;
  font-family: var(--font-base);
}

/* Small Text */
.text-sm {
  font-size: 0.875rem;    /* 14px */
  line-height: 1.5;
}
```

### Typography Rules

#### ✅ DO:
- Use **bold weights** (600-700) for emphasis
- Maintain **generous line-height** (1.5-1.6) for body text
- Apply **font-heading** for all titles and CTAs
- Use **sentence case** for most UI text (not title case)
- Keep **line length** between 50-75 characters for readability

#### ❌ DON'T:
- Use font weights below 400 (too light)
- Apply italic styles (doesn't fit brutalist aesthetic)
- Use decorative or script fonts
- Create complex typographic hierarchies (keep it simple)
- Use all caps extensively (only for labels/badges)

---

## Spacing & Layout

### Spacing Scale

Consistent spacing creates visual rhythm and hierarchy.

```css
/* Base Spacing Scale */
--spacing-0: 0px;
--spacing-1: 4px;
--spacing-2: 8px;
--spacing-2-5: 10px;
--spacing-3: 12px;
--spacing-4: 16px;
--spacing-5: 20px;
--spacing-6: 24px;
--spacing-8: 32px;
--spacing-10: 40px;
--spacing-12: 48px;
--spacing-16: 64px;
--spacing-20: 80px;
--spacing-24: 96px;
```

### Layout Guidelines

#### Container Widths
```jsx
/* Page Container */
<div className="w-container max-w-[1400px] mx-auto px-4">
  Content
</div>

/* Content Container */
<div className="max-w-[900px] mx-auto">
  Narrow content
</div>

/* Full Width Sections */
<section className="w-full px-4 md:px-8 lg:px-16">
  Full bleed section
</section>
```

#### Grid Systems

**Two-Column Layout**:
```jsx
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
  <div>Column 1</div>
  <div>Column 2</div>
</div>
```

**Three-Column Layout** (Three Pillars):
```jsx
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
  <div>Pillar 1</div>
  <div>Pillar 2</div>
  <div>Pillar 3</div>
</div>
```

#### Spacing Rules

| Element | Top/Bottom | Left/Right | Gap |
|---------|-----------|------------|-----|
| Section Padding | `py-12 md:py-20` | `px-4 md:px-8` | - |
| Card Padding | `py-6` | `px-6` | - |
| Card Grid | - | - | `gap-6` |
| Button Padding | `py-2 md:py-3` | `px-4 md:px-6` | - |
| Input Padding | `py-2` | `px-3` | - |
| Stacked Content | `space-y-6` | - | - |
| Inline Elements | - | - | `gap-2.5` |

---

## Borders & Shadows

### Border System

**Universal Border Pattern**:
```css
border-2 border-border rounded-base
```

#### Border Widths
- **Standard**: `border-2` (2px) - Used on all components
- **Heavy** (optional): `border-4` (4px) - For extra emphasis on hero cards

**Border Radius**:
```css
--radius-base: 0.375rem; /* 6px - slight rounding */
```

**Implementation**:
```jsx
<div className="border-2 border-black rounded-base">
  Component
</div>
```

#### Border Rules

✅ **Always apply 2px borders to**:
- Cards
- Buttons
- Input fields
- Images
- Containers
- Modals

❌ **Never**:
- Use 1px borders (too subtle)
- Remove borders entirely
- Use border-radius > 8px (too rounded)
- Apply borders only on hover (borders are permanent)

---

### Shadow System

Neobrutalism uses **hard, offset shadows** (not blurred) to create depth.

**Shadow Definition**:
```css
/* Standard Shadow */
.shadow-shadow {
  box-shadow: 8px 8px 0px 0px rgba(0, 0, 0, 1);
}

/* Small Shadow (for smaller components) */
.shadow-shadow-sm {
  box-shadow: 4px 4px 0px 0px rgba(0, 0, 0, 1);
}

/* Navigation Shadow */
.shadow-nav {
  box-shadow: 0px 4px 0px 0px rgba(0, 0, 0, 1);
}
```

**Custom Shadow Variables**:
```css
--boxShadowX: 8px;
--boxShadowY: 8px;
```

#### Hover Interaction Pattern

The signature neobrutalism hover effect **removes the shadow** while **translating the element**:

```jsx
<button className="
  shadow-shadow
  hover:translate-x-[8px]
  hover:translate-y-[8px]
  hover:shadow-none
  transition-all
">
  Hover Me
</button>
```

**Effect Explanation**:
- Default: Element has 8px shadow offset
- Hover: Element moves 8px right and 8px down, shadow disappears
- Result: Element appears to "press into" the surface

#### Shadow Application

| Component | Shadow Class | Hover Behavior |
|-----------|-------------|----------------|
| Card | `shadow-shadow` | Static (no hover) |
| Button | `shadow-shadow` | Translate + remove shadow |
| Input (focused) | `ring-2 ring-black ring-offset-2` | Focus ring instead |
| Navigation | `shadow-nav` | Static |
| Modal | `shadow-shadow` | Static |

---

## Component Patterns

### Button Component

**Primary Button** (CTA):
```jsx
<button className="
  inline-flex items-center justify-center
  px-6 py-3
  bg-accent-yellow
  text-black
  border-2 border-black
  rounded-base
  shadow-shadow
  font-base font-semibold
  hover:translate-x-[8px] hover:translate-y-[8px] hover:shadow-none
  transition-all
  gap-2
">
  Start Analysis
</button>
```

**Secondary Button**:
```jsx
<button className="
  inline-flex items-center justify-center
  px-6 py-3
  bg-white
  text-black
  border-2 border-black
  rounded-base
  shadow-shadow
  font-base font-semibold
  hover:translate-x-[8px] hover:translate-y-[8px] hover:shadow-none
  transition-all
">
  Learn More
</button>
```

**Button Sizes**:
- **Small**: `px-4 py-2 text-sm`
- **Medium** (default): `px-6 py-3 text-base`
- **Large**: `px-8 py-4 text-lg`

---

### Card Component

**Standard Card**:
```jsx
<div className="
  flex flex-col
  p-6
  bg-white
  border-2 border-black
  rounded-base
  shadow-shadow
  gap-4
">
  <div className="flex flex-col gap-2">
    <h3 className="text-xl font-heading font-bold">Card Title</h3>
    <p className="text-sm text-gray-600">Card description</p>
  </div>

  <div className="flex flex-col gap-4">
    {/* Card content */}
  </div>

  <div className="flex gap-2">
    {/* Card actions */}
  </div>
</div>
```

**Card Variants**:

*Pillar Card* (for Three Pillars display):
```jsx
<div className="
  flex flex-col
  p-8
  bg-white
  border-4 border-black
  rounded-base
  shadow-shadow
  gap-6
  text-center
">
  <div className="text-5xl">🎯</div>
  <h3 className="text-2xl font-heading font-bold">Visibility</h3>
  <p className="text-base">Description of the pillar...</p>
</div>
```

---

### Input Component

**Text Input**:
```jsx
<input
  type="text"
  className="
    w-full
    px-3 py-2
    bg-secondary-background
    text-black
    border-2 border-black
    rounded-base
    font-base
    placeholder:text-gray-500
    focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2
    focus-visible:outline-none
    transition-all
  "
  placeholder="Enter hotel name..."
/>
```

**Input with Label**:
```jsx
<div className="flex flex-col gap-2">
  <label className="text-sm font-base font-semibold">
    Hotel Name
  </label>
  <input
    type="text"
    className="w-full px-3 py-2 bg-secondary-background border-2 border-black rounded-base"
  />
</div>
```

**Focus States**:
- Use `ring-2 ring-black ring-offset-2` for focus
- Never use subtle blue glows (too conventional)
- Bold, visible focus indicators for accessibility

---

### Badge Component

**Status Badge**:
```jsx
<span className="
  inline-flex items-center
  px-3 py-1
  bg-accent-yellow
  text-black
  border-2 border-black
  rounded-base
  text-xs font-base font-bold
  uppercase
">
  High Priority
</span>
```

**Badge Variants**:
- High Importance: `bg-accent-yellow`
- Medium Importance: `bg-accent-blue`
- Low Importance: `bg-white`

---

### Modal/Dialog Component

**Modal Overlay + Content**:
```jsx
<div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
  <div className="
    w-full max-w-[600px]
    p-8
    bg-white
    border-4 border-black
    rounded-base
    shadow-shadow
    flex flex-col
    gap-6
  ">
    <div className="flex items-center justify-between">
      <h2 className="text-2xl font-heading font-bold">Modal Title</h2>
      <button className="text-2xl hover:scale-110 transition-transform">×</button>
    </div>

    <div className="flex flex-col gap-4">
      {/* Modal content */}
    </div>

    <div className="flex gap-2 justify-end">
      {/* Modal actions */}
    </div>
  </div>
</div>
```

---

### Accordion Component

**Collapsible Section**:
```jsx
<div className="border-2 border-black rounded-base overflow-hidden">
  <button className="
    w-full
    px-6 py-4
    bg-white
    border-b-2 border-black
    flex items-center justify-between
    font-base font-semibold
    hover:bg-gray-50
    transition-colors
  ">
    <span>Section Title</span>
    <span className="text-2xl">▼</span>
  </button>

  <div className="px-6 py-4 bg-secondary-background">
    {/* Accordion content */}
  </div>
</div>
```

---

## Animation Principles

### Core Animation Rules

1. **Keep It Snappy** - Animations should be quick (150-300ms)
2. **Use Transforms** - `translate`, `scale`, `rotate` are GPU-accelerated
3. **Avoid Opacity Fades** - Too subtle for neobrutalism (use scale or slide instead)
4. **Be Deliberate** - Animations should enhance understanding, not decorate

### Standard Transitions

**Global Transition Class**:
```css
transition-all duration-200 ease-in-out
```

**Recommended Durations**:
- Micro interactions (button hover): `150ms`
- Component transitions (modal open): `200ms`
- Page transitions: `300ms`
- Marquee/continuous animations: `linear` with long duration

### Animation Patterns

**Hover Grow**:
```jsx
<div className="hover:scale-105 transition-transform duration-150">
  Content
</div>
```

**Slide In from Bottom**:
```jsx
<div className="
  opacity-0 translate-y-4
  animate-[slideUp_300ms_ease-out_forwards]
">
  Content
</div>
```

**Marquee Scroll** (for testimonials, logos):
```jsx
<div className="overflow-hidden">
  <div className="flex gap-4 animate-marquee-left">
    {/* Repeating items */}
  </div>
</div>
```

**Custom Animation Definition** (in Tailwind config):
```js
theme: {
  extend: {
    animation: {
      'marquee-left': 'marqueeLeft 30s linear infinite',
      'marquee-up': 'marqueeUp 30s linear infinite',
    },
    keyframes: {
      marqueeLeft: {
        '0%': { transform: 'translateX(0)' },
        '100%': { transform: 'translateX(-50%)' },
      },
      marqueeUp: {
        '0%': { transform: 'translateY(0)' },
        '100%': { transform: 'translateY(-50%)' },
      },
    }
  }
}
```

---

## Responsive Design

### Breakpoint System

```js
// Tailwind breakpoints
screens: {
  'sm': '640px',   // Mobile landscape
  'md': '768px',   // Tablet
  'lg': '1024px',  // Laptop
  'xl': '1280px',  // Desktop
  '2xl': '1536px', // Large desktop
}
```

### Mobile-First Approach

**Always design for mobile first**, then enhance for larger screens.

**Example**:
```jsx
<div className="
  grid grid-cols-1 gap-4
  md:grid-cols-2 md:gap-6
  lg:grid-cols-3 lg:gap-8
">
  {/* Cards */}
</div>
```

### Responsive Patterns

**Typography Scaling**:
```jsx
<h1 className="text-2xl md:text-4xl lg:text-5xl">
  Responsive Heading
</h1>
```

**Padding/Spacing**:
```jsx
<section className="px-4 py-12 md:px-8 md:py-20 lg:px-16 lg:py-24">
  Content
</section>
```

**Layout Switching**:
```jsx
<div className="flex flex-col md:flex-row gap-4">
  {/* Stacked on mobile, horizontal on tablet+ */}
</div>
```

### Mobile Optimization Rules

✅ **DO**:
- Test on 320px width (iPhone SE)
- Ensure touch targets are min 44x44px
- Stack complex layouts vertically on mobile
- Reduce padding/gaps on mobile (e.g., `gap-4 md:gap-6`)
- Use `text-base` or larger for body text (16px minimum)

❌ **DON'T**:
- Hide important content on mobile
- Use hover-only interactions (no touch equivalent)
- Create horizontal scroll situations
- Use font sizes below 14px

---

## Accessibility

### ARIA Standards

Follow **WAI-ARIA** guidelines for all interactive components.

**Required Attributes**:
```jsx
{/* Button */}
<button aria-label="Start hotel analysis">Start</button>

{/* Input */}
<input aria-required="true" aria-invalid={hasError} />

{/* Modal */}
<div role="dialog" aria-modal="true" aria-labelledby="modal-title">
  <h2 id="modal-title">Modal Title</h2>
</div>

{/* Loading State */}
<div role="status" aria-live="polite" aria-busy="true">
  Loading...
</div>
```

### Keyboard Navigation

**Required**:
- All interactive elements must be keyboard accessible
- Visible focus indicators (use `focus-visible:ring-2`)
- Logical tab order (use `tabIndex` if needed)
- Escape key closes modals/dialogs
- Enter/Space activates buttons

**Example**:
```jsx
<button
  className="focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
  onKeyDown={(e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      handleClick();
    }
  }}
>
  Click Me
</button>
```

### Color Contrast

**WCAG 2.1 Level AA Requirements**:
- Normal text (16px+): 4.5:1 contrast ratio
- Large text (24px+): 3:1 contrast ratio
- UI components: 3:1 contrast ratio

**Guestlove.me Standards**:
- Black on white: ✅ 21:1 (excellent)
- White on accent-yellow: ⚠️ Test required (may need dark text)
- White on accent-pink: ⚠️ Test required

**Testing Tools**:
- Chrome DevTools Contrast Checker
- WebAIM Contrast Checker
- Lighthouse Accessibility Audit

### Screen Reader Support

**Semantic HTML**:
```jsx
{/* Use semantic elements */}
<header>...</header>
<nav>...</nav>
<main>...</main>
<section>...</section>
<footer>...</footer>

{/* Not generic divs everywhere */}
```

**Alt Text for Images**:
```jsx
<img src="hotel.jpg" alt="Grand Palace Hotel exterior view" />
```

**Hidden Content**:
```jsx
{/* Visually hidden but screen-reader accessible */}
<span className="sr-only">Loading hotel information</span>
```

---

## Implementation Guidelines

### Tailwind CSS Configuration

**Required `tailwind.config.ts` Setup**:

```typescript
import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        main: 'var(--main)',
        'main-foreground': 'var(--main-foreground)',
        'secondary-background': 'var(--secondary-background)',
        border: 'var(--border)',
        'accent-yellow': '#FFEB00',
        'accent-pink': '#FF6EC7',
        'accent-blue': '#00B8FF',
        'accent-lime': '#CCFF00',
      },
      fontFamily: {
        heading: ['Space Grotesk', 'sans-serif'],
        base: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        base: '0.375rem', // 6px
      },
      boxShadow: {
        shadow: '8px 8px 0px 0px rgba(0, 0, 0, 1)',
        'shadow-sm': '4px 4px 0px 0px rgba(0, 0, 0, 1)',
        nav: '0px 4px 0px 0px rgba(0, 0, 0, 1)',
      },
      borderWidth: {
        '3': '3px',
        '4': '4px',
      },
      animation: {
        'marquee-left': 'marqueeLeft 30s linear infinite',
        'marquee-up': 'marqueeUp 30s linear infinite',
      },
      keyframes: {
        marqueeLeft: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        marqueeUp: {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(-50%)' },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}

export default config
```

### CSS Variables Setup

**Global CSS** (`src/styles/globals.css`):

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    /* Colors */
    --main: #ffffff;
    --main-foreground: #000000;
    --secondary-background: #f5f5f5;
    --border: #000000;

    /* Spacing */
    --container-width: 1400px;

    /* Shadow Variables */
    --boxShadowX: 8px;
    --boxShadowY: 8px;
  }

  .dark {
    --main: #000000;
    --main-foreground: #ffffff;
    --secondary-background: #1a1a1a;
    --border: #ffffff;
  }

  /* Typography Base */
  body {
    @apply font-base text-base text-main-foreground bg-main;
  }

  /* Headings */
  h1, h2, h3, h4, h5, h6 {
    @apply font-heading font-bold;
  }
}

/* Utility Classes */
@layer utilities {
  .w-container {
    width: 100%;
    max-width: var(--container-width);
  }

  .text-balance {
    text-wrap: balance;
  }
}
```

---

## Component Library Integration

### Using Neobrutalism Components

**Installation** (if using shadcn/ui base):
```bash
npx shadcn-ui@latest init
```

**Custom Components**:
Since neobrutalism-components is no longer maintained, we'll **build our own** following the patterns in this guide.

**Recommended Approach**:
1. Create components in `src/components/ui/`
2. Follow the patterns documented here
3. Use `data-slot` attributes for semantic styling hooks
4. Maintain consistent border/shadow/spacing patterns

---

## Design Checklist

### Component Creation Checklist

Before shipping any component:

```
□ 2px borders applied (black in light mode, white in dark)
□ rounded-base border radius (6px)
□ shadow-shadow applied to elevated components
□ Proper hover states (translate + shadow-none for buttons)
□ Mobile responsive (tested at 320px width)
□ Touch targets min 44x44px
□ Focus-visible states with ring-2
□ ARIA attributes where needed
□ Semantic HTML structure
□ Color contrast meets WCAG AA (4.5:1 minimum)
□ Keyboard navigation works
□ Screen reader friendly
□ Font uses font-heading or font-base
□ Spacing uses standard scale (gap-4, p-6, etc.)
□ No gradients, no subtle effects
```

---

## Anti-Patterns to Avoid

### ❌ DON'T DO THIS:

**Subtle Borders**:
```jsx
{/* TOO SUBTLE */}
<div className="border border-gray-200">...</div>
```

**Blurred Shadows**:
```jsx
{/* WRONG - This isn't neobrutalism */}
<div className="shadow-lg">...</div>
```

**Rounded Corners**:
```jsx
{/* TOO ROUNDED */}
<div className="rounded-xl">...</div>
```

**Gradient Backgrounds**:
```jsx
{/* NO GRADIENTS */}
<div className="bg-gradient-to-r from-blue-500 to-purple-500">...</div>
```

**Subtle Hover Effects**:
```jsx
{/* TOO SUBTLE */}
<button className="hover:opacity-80">...</button>
```

### ✅ DO THIS INSTEAD:

**Bold Borders**:
```jsx
<div className="border-2 border-black">...</div>
```

**Hard Shadows**:
```jsx
<div className="shadow-shadow">...</div>
```

**Slight Rounding**:
```jsx
<div className="rounded-base">...</div>
```

**Solid Colors**:
```jsx
<div className="bg-accent-yellow">...</div>
```

**Bold Hover Effects**:
```jsx
<button className="hover:translate-x-[8px] hover:translate-y-[8px] hover:shadow-none">
  ...
</button>
```

---

## Examples Gallery

### Example 1: Hero Section

```jsx
<section className="w-full px-4 py-20 md:px-8 md:py-32 bg-white">
  <div className="w-container mx-auto flex flex-col items-center gap-8 text-center">
    <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold max-w-[800px] text-balance">
      Know where your hotel stands online
    </h1>

    <p className="text-lg md:text-xl max-w-[600px] text-gray-700">
      Get AI-powered analysis of your hotel's online presence across Visibility,
      Value Proposition, and Value for Money.
    </p>

    <button className="
      px-8 py-4
      bg-accent-yellow
      text-black
      border-2 border-black
      rounded-base
      shadow-shadow
      font-base font-bold text-lg
      hover:translate-x-[8px] hover:translate-y-[8px] hover:shadow-none
      transition-all
    ">
      Start Free Analysis
    </button>
  </div>
</section>
```

### Example 2: Three Pillars Grid

```jsx
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
  {/* Pillar 1 */}
  <div className="
    flex flex-col items-center text-center
    p-8
    bg-white
    border-4 border-black
    rounded-base
    shadow-shadow
    gap-4
  ">
    <div className="text-6xl">🔍</div>
    <h3 className="text-2xl font-heading font-bold">Visibility</h3>
    <p className="text-base text-gray-700">
      How easily can guests find you online? We analyze your presence
      across search engines and booking platforms.
    </p>
  </div>

  {/* Pillar 2 */}
  <div className="
    flex flex-col items-center text-center
    p-8
    bg-white
    border-4 border-black
    rounded-base
    shadow-shadow
    gap-4
  ">
    <div className="text-6xl">💎</div>
    <h3 className="text-2xl font-heading font-bold">Value Proposition</h3>
    <p className="text-base text-gray-700">
      Does your online messaging clearly communicate what makes
      your hotel special and unique?
    </p>
  </div>

  {/* Pillar 3 */}
  <div className="
    flex flex-col items-center text-center
    p-8
    bg-white
    border-4 border-black
    rounded-base
    shadow-shadow
    gap-4
  ">
    <div className="text-6xl">💰</div>
    <h3 className="text-2xl font-heading font-bold">Value for Money</h3>
    <p className="text-base text-gray-700">
      Are you effectively communicating the value guests receive
      for their investment?
    </p>
  </div>
</div>
```

### Example 3: Input Form

```jsx
<div className="flex flex-col gap-6 p-8 bg-white border-2 border-black rounded-base shadow-shadow max-w-[500px]">
  <h2 className="text-2xl font-heading font-bold">Start Your Analysis</h2>

  <div className="flex flex-col gap-2">
    <label className="text-sm font-base font-semibold">Hotel Name</label>
    <input
      type="text"
      placeholder="e.g., Grand Palace Hotel"
      className="
        w-full px-3 py-2
        bg-secondary-background
        border-2 border-black
        rounded-base
        font-base
        placeholder:text-gray-500
        focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2
        focus-visible:outline-none
        transition-all
      "
    />
  </div>

  <div className="flex flex-col gap-2">
    <label className="text-sm font-base font-semibold">City</label>
    <input
      type="text"
      placeholder="e.g., New York"
      className="
        w-full px-3 py-2
        bg-secondary-background
        border-2 border-black
        rounded-base
        font-base
        placeholder:text-gray-500
        focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2
        focus-visible:outline-none
        transition-all
      "
    />
  </div>

  <button className="
    w-full px-6 py-3
    bg-accent-yellow
    text-black
    border-2 border-black
    rounded-base
    shadow-shadow
    font-base font-bold
    hover:translate-x-[8px] hover:translate-y-[8px] hover:shadow-none
    transition-all
  ">
    Analyze My Hotel
  </button>
</div>
```

---

## Resources

### References
- **Primary**: https://www.neobrutalism.dev/
- **GitHub**: https://github.com/ekmas/neobrutalism-components (archived, MIT license)
- **Foundation**: shadcn/ui components
- **Tailwind CSS**: https://tailwindcss.com/

### Fonts
- **Space Grotesk**: https://fonts.google.com/specimen/Space+Grotesk
- **Inter**: https://fonts.google.com/specimen/Inter

### Tools
- **Color Contrast Checker**: https://webaim.org/resources/contrastchecker/
- **Tailwind Play**: https://play.tailwindcss.com/
- **Figma Neobrutalism Kit** (if creating mockups)

---

**Document Status**: Active design system for Guestlove.me
**Next Document**: Sprint plan (SP_001) will reference these guidelines
**Maintenance**: Update as new patterns emerge during implementation
**Version**: 1.0.0 - Initial design system documentation
