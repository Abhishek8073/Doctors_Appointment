# 🎨 DocCare UI - Visual Design Guide

## Color Palette

### Primary Colors
```
Blue (#0066cc) - Primary Actions
  Used for: Main buttons, links, highlights
  Example: "Book Appointment", "Log In"

Gray (#6b7280) - Secondary Actions  
  Used for: Support buttons, navigation
  Example: "Cancel", "Back"

Green (#10b981) - Success/Positive
  Used for: Confirmations, success states
  Example: "Confirmed", "Completed"

Red (#ef4444) - Danger/Negative
  Used for: Deletions, cancellations
  Example: "Cancel Appointment", "Delete"

Yellow (#f59e0b) - Warnings/Alerts
  Used for: Pending states, alerts
  Example: "Pending", "Review Required"
```

### Neutral Colors
```
Background: #f3f4f6 (Light gray)
Card: #ffffff (White)
Text Primary: #111827 (Dark)
Text Secondary: #6b7280 (Gray)
Border: #e5e4e7 (Light border)
```

---

## Typography System

### Font Family
```
Primary: Inter (Google Fonts)
Fallback: system-ui, Segoe UI, Roboto, sans-serif
Code: Monospace (Consolas, Monaco)
```

### Font Sizes & Hierarchy
```
H1 (36px):  Main page titles
H2 (30px):  Section headers
H3 (24px):  Subsection headers
Body (16px): Normal text
Small (14px): Helper text, labels
Tiny (12px):  Meta information
```

### Font Weights
```
Bold (700):    Headings, important text
Semibold (600): Subheadings, labels
Medium (500):  Button text, emphasis
Regular (400): Body text, descriptions
```

---

## Component Styling

### Buttons

**Primary Button**
```
Background: Blue (#0066cc)
Text: White
Padding: 10px 16px
Border-radius: 8px
Hover: Darker Blue
Active: Even Darker
Disabled: 50% opacity

Size: 48px height (including padding)
Font: 16px, Medium weight
```

**Secondary Button**
```
Background: Gray (#e5e4e7)
Text: Dark Gray (#111827)
Padding: 10px 16px
Border-radius: 8px
Hover: Darker Gray
Active: Even Darker
```

**Danger Button**
```
Background: Red (#ef4444)
Text: White
Padding: 10px 16px
Border-radius: 8px
Hover: Darker Red
Active: Even Darker
```

### Cards
```
Background: White
Border: 1px Light Gray (#e5e4e7)
Padding: 24px
Border-radius: 12px
Box-shadow: 0 1px 3px rgba(0,0,0,0.1)
Hover shadow: 0 4px 6px rgba(0,0,0,0.1)
Transition: 200ms ease
```

### Forms

**Input Fields**
```
Background: White
Border: 1px solid Gray (#d1d5db)
Padding: 10px 16px
Border-radius: 8px
Font-size: 16px
Focus: 2px Blue ring
Focus border: Transparent
Placeholder: Light Gray

Height: 44px (including padding)
```

**Labels**
```
Font-size: 14px
Font-weight: 600
Color: Dark Gray (#374151)
Margin-bottom: 8px
Display: Block
```

**Form Sections**
```
Spacing between fields: 20px
Section separator: 1px Light Gray
Padding: 24px per section
```

---

## Spacing System

### Base Unit: 4px

```
8px    → Extra tight spacing
12px   → Tight spacing
16px   → Standard spacing (used most)
24px   → Comfortable spacing (cards, sections)
32px   → Large spacing
40px   → Extra large spacing
48px   → Massive spacing (between major sections)
```

### Common Usages
```
Padding: 16px (buttons), 24px (cards)
Margin: 8px (between elements), 24px (sections)
Gap: 16px (small items), 24px (cards)
Border-radius: 8px (inputs), 12px (cards)
```

---

## Layout Grid

### Container
```
Max-width: 1280px (80rem)
Padding: 16px (mobile), 24px (tablet), 32px (desktop)
Center aligned
```

### Grid System
```
Mobile (< 640px): 1 column
Tablet (768px+):  2 columns
Desktop (1024px+): 3 columns
Large (1280px+):  4 columns
```

### Breakpoints
```
sm: 640px   (Small phones)
md: 768px   (Tablets)
lg: 1024px  (Laptops)
xl: 1280px  (Large screens)
2xl: 1536px (Extra large)
```

---

## Component Library

### Button Styles

**Default State**
```
.btn-primary
  - Blue background
  - White text
  - Medium border-radius
  - Smooth hover transition
```

**Hover State**
```
- Darker background (shade +1)
- Slight lift effect
- Cursor pointer
```

**Active State**
```
- Even darker background (shade +2)
- Slight press effect
- Instant feedback
```

**Disabled State**
```
- 50% opacity
- Cursor not-allowed
- No hover effect
```

### Card Styles

**Hover Effect**
```
- Shadow increases
- Slight scale up (99% → 100%)
- Smooth transition (200ms)
```

**States**
```
Default: Light shadow
Hover: Medium shadow
Active: Pressed state
Loading: Skeleton effect (ready)
Error: Red border
Success: Green border
```

---

## Interactive Elements

### Buttons
- Min width: 120px
- Min height: 44px
- Font size: 16px
- Padding: 10px 16px
- Icon + text spacing: 8px

### Forms
- Field height: 44px
- Label size: 14px
- Helper text: 12px
- Spacing: 20px between fields

### Cards
- Min height: Auto (content-dependent)
- Min width: 280px
- Padding: 24px
- Gap between cards: 24px

### Navigation
- Height: 64px
- Logo size: 40px (width/height)
- Link spacing: 32px
- Button spacing: 12px

---

## States & Variations

### Status Badges
```
Scheduled: Blue background, blue text (light)
Completed: Green background, green text (light)
Cancelled: Red background, red text (light)
Pending: Yellow background, yellow text (light)
```

### Loading States
```
- Skeleton screens with gray pulsing
- Loading spinners (circular, 24px)
- Loading bars (linear progress)
- "Loading..." text below button
```

### Empty States
```
- Large icon (48px)
- Heading text
- Description text
- CTA button
- Centered layout
```

### Error States
```
- Red border on form fields
- Red error icon (⚠️)
- Error message below field
- Red text color
- Optional: Red background (light)
```

---

## Accessibility Features

### Color Contrast
```
Large text: 3:1 minimum
Normal text: 4.5:1 minimum
Graphics: 3:1 minimum
All backgrounds tested
```

### Focus States
```
- 2px colored ring (blue)
- Visible on all interactive elements
- High contrast
- No outline removed
```

### Text Sizing
```
Minimum: 14px
Body: 16px
Large text: 18px+
Mobile: Base sizes + 2px
```

### Spacing & Touch
```
Minimum touch target: 44px × 44px
Minimum spacing: 8px between interactive elements
Readable line length: 50-75 characters
```

---

## Gradients & Effects

### Background Gradients
```
Primary: Blue to Purple (top-left to bottom-right)
Secondary: Blue to Cyan (horizontal)
Dark: Gray gradients (subtle)
```

### Shadow System
```
Small shadow: 0 1px 3px rgba(0,0,0,0.1)
Medium shadow: 0 4px 6px rgba(0,0,0,0.1)
Large shadow: 0 10px 15px rgba(0,0,0,0.1)
Extra Large: 0 20px 25px rgba(0,0,0,0.1)
```

### Transitions
```
Default: 200ms ease
Fast: 150ms ease
Slow: 300ms ease
Instant: 50ms ease
```

---

## Logo & Branding

### Logo
```
Size (default): 40px × 40px
Min size: 32px × 32px
Max size: 64px × 64px
Background: Blue gradient (#0066cc to #0088ff)
Icon: Medical cross (⚕️)
Color: White
Spacing: 16px around logo
```

### Brand Name
```
Font: Inter Bold
Size: 24px
Color: Dark gray (#111827)
Spacing: 8px from logo
```

### Tagline
```
Font: Inter Regular
Size: 14px
Color: Medium gray (#6b7280)
Optional: Display below main title
```

---

## Dark Mode Ready

### Color Mapping (Optional Feature)
```
Light Background: #f3f4f6 → Dark: #1f2937
Light Text: #111827 → Dark: #f3f4f6
Light Border: #e5e4e7 → Dark: #374151
Light Card: #ffffff → Dark: #2d3748

Primary colors remain the same (blue, green, red)
but adjust lightness/contrast as needed
```

---

## Icon System

### Icon Sizes
```
Small: 16px × 16px
Regular: 24px × 24px
Large: 32px × 32px
Extra Large: 48px × 48px
```

### Icon Types Used
```
Calendar 📅 - Dates
Clock ⏰ - Times
Doctor 👨‍⚕️ - Profiles
Heart ❤️ - Health
Search 🔍 - Find
Settings ⚙️ - Config
Menu ☰ - Navigation
Close ✕ - Dismiss
Check ✓ - Success
```

---

## Responsive Typography

### Mobile
```
H1: 28px → 36px on tablet
H2: 24px → 30px on tablet
Body: 14px → 16px on tablet
Small: 12px → 14px on tablet
```

### Desktop
```
H1: 36px (stable)
H2: 30px (stable)
Body: 16px (stable)
Small: 14px (stable)
Line-height: 1.5 (150%)
```

---

## Finalization Checklist

- ✅ Colors tested for contrast
- ✅ Fonts load correctly
- ✅ Spacing is consistent
- ✅ Components are reusable
- ✅ Responsive on all sizes
- ✅ Touch targets are 44px+
- ✅ Focus states visible
- ✅ Loading states clear
- ✅ Empty states helpful
- ✅ Error states obvious

---

**Design System Version**: 1.0
**Last Updated**: 2024
**Status**: ✅ Complete & Ready
