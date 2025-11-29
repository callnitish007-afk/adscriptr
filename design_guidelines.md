# Ad Concept Analyzer - Design Guidelines

## Design Approach

**Selected Approach:** Design System (Notion-inspired with modern SaaS refinement)

**Justification:** This is a professional analysis tool requiring clarity, information hierarchy, and cognitive ease. The Notion aesthetic provides familiarity while maintaining premium positioning. Drawing additional inspiration from Linear's typography and Stripe's restraint.

**Core Principles:**
- Clarity over decoration
- Generous whitespace for cognitive breathing room
- Information hierarchy through typography and spacing
- Professional credibility through refined simplicity

## Typography System

**Font Stack:**
- Primary: Inter (Google Fonts) - body text, UI elements
- Accent: Space Grotesk (Google Fonts) - headings, numbers, scores

**Hierarchy:**
- Page Titles: text-4xl to text-5xl, font-bold, Space Grotesk
- Section Headers: text-2xl to text-3xl, font-semibold, Space Grotesk
- Card Titles: text-xl, font-semibold, Inter
- Body Text: text-base, font-normal, Inter
- Labels/Meta: text-sm, font-medium, Inter
- Scores/Numbers: text-6xl to text-7xl, font-bold, Space Grotesk (feature display)

## Layout System

**Spacing Primitives:** Use Tailwind units of 2, 4, 6, 8, 12, 16, 24
- Component padding: p-6 to p-8
- Section spacing: space-y-8 to space-y-12
- Card gaps: gap-6
- Container margins: mx-auto with max-w-5xl

**Grid Structure:**
- Single column content: max-w-3xl centered
- Two-column layouts: grid-cols-1 md:grid-cols-2 gap-6
- Three-column stats: grid-cols-1 md:grid-cols-3 gap-4

## Component Library

### Input Page Components

**Main Container:**
- Centered layout with max-w-2xl
- Vertical spacing: space-y-8
- Top padding: pt-24 for breathing room

**Hero Section:**
- No large hero image needed
- App logo/icon (simple, minimal)
- Title: text-4xl, font-bold, Space Grotesk
- Subtitle: text-lg, text-muted (one line explaining the tool)
- Vertical spacing: space-y-4

**Form Elements:**
- Textarea: min-h-64, rounded-lg border, p-4, focus ring
- Dropdowns: Full-width, rounded-lg, p-3, custom arrow icon
- Labels: text-sm font-medium, mb-2
- Form group spacing: space-y-6

**Primary CTA:**
- Large button: px-8 py-4, text-lg font-semibold
- Rounded-lg, full width on mobile, auto width on desktop
- Centered below form

### Report Page Components

**Page Header:**
- Title + metadata bar
- Breadcrumb or back navigation
- Spacing: mb-12

**Score Cards:**
- Large number display (text-6xl to text-7xl, Space Grotesk)
- Card background with subtle border
- Padding: p-8
- Shadow: subtle elevation
- Rounded corners: rounded-xl

**Two-Column Score Layout:**
- Hook Score: Full width card, centered number
- Cold/Warm Scores: Two-column grid below, equal width cards

**Content Sections:**
- Card-based layout: rounded-xl, border, p-6
- Section header inside card: text-2xl font-semibold mb-4
- Spacing between cards: space-y-6

**List Items (Biases, Improvements):**
- Each item in subtle bordered container
- Padding: p-4, rounded-lg
- Icon or bullet on left (from Heroicons)
- Title: font-semibold
- Description: text-sm, slightly muted
- Strength scores: Badge component (rounded-full, px-3 py-1, text-xs)

**Mental Models Grid:**
- Two-column on desktop: grid-cols-1 md:grid-cols-2
- Each model as card with icon, title, and two subsections
- Spacing: gap-6

**Alternative Hooks:**
- Numbered list (1-5)
- Each hook in bordered container with copy icon
- Monospace font for the hook text itself
- Padding: p-4

**Shot List:**
- Table-like structure or card per shot
- Four columns of info: Shot #, Camera, Action, Purpose
- Responsive: Stack on mobile
- Alternating subtle background for rows

**Action Buttons:**
- Primary: "Run Another Analysis" (prominent, px-6 py-3)
- Secondary actions right-aligned
- Button group spacing: gap-4

### Navigation

**Top Bar:**
- Fixed or sticky header
- Logo left, minimal right-side elements
- Height: h-16
- Border bottom
- Background with blur effect

## Interaction Patterns

**Loading States:**
- Skeleton loaders for report sections during API call
- Spinner with "Analyzing your ad concept..." text
- Progress indicator optional but not animated

**Expandable Sections:**
- Chevron icon (Heroicons) indicating expand/collapse
- Smooth height transition
- Sections start expanded on initial load

**Error States:**
- Alert component: rounded-lg, border-l-4, p-4
- Error icon + message
- Retry button included

## Page-Specific Layouts

### Input Page
- Centered single column
- Minimal header (logo + title)
- Generous top padding (pt-24)
- Form centered in viewport
- Footer with simple links (optional)

### Report Page
- Container: max-w-6xl mx-auto
- Header with title + "New Analysis" button (top right)
- Score summary at top (full width)
- Content sections in single column below
- Sticky back-to-top button after scroll

## Responsive Behavior

- Mobile: All single column, stack cards
- Tablet (md:): Two-column grids where appropriate
- Desktop (lg:): Maintain max-w constraints, don't stretch to full screen
- Consistent padding: px-4 on mobile, px-6 on tablet, px-8 on desktop

## Visual Rhythm

- Section headers: mb-6
- Card internal spacing: p-6 to p-8
- Between sections: space-y-8 to space-y-12
- List items: space-y-3 to space-y-4
- Maintain consistent border-radius: rounded-lg for cards, rounded-md for inputs

## Images

No large hero images required. Use:
- Simple app icon/logo (SVG, minimal)
- Optional: Small illustrative icons within score cards (from Heroicons)
- No stock photography

This design creates a professional, focused analysis tool that prioritizes information clarity and user efficiency while maintaining visual sophistication.