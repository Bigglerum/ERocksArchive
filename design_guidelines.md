# Design Guidelines: e-Rocks Archive App POC

## Design Approach
**Reference-Based Approach:** Drawing inspiration from specialized catalog and collection management applications like Artsy, Heritage Auctions, and museum collection interfaces. The design prioritizes specimen showcasing with clean, data-rich layouts that let the mineral photography shine.

## Brand Identity & Core Principles

### Brand Elements
- **Primary Brand Color:** Red 600 (220 60% 50%) - used for accents, highlights, and brand identity
- **Logo Treatment:** "e-rocks" with lowercase "e" and capital "R" in Rocks
- **Signature Element:** 1px red stripe at top of viewport serves as consistent brand anchor
- **Design Philosophy:** Professional, data-focused interface that emphasizes specimen photography and scientific accuracy

### Color Palette

**Light Mode:**
- Background: Gray gradients (50-100)
- Text Primary: Gray 800
- Text Secondary: Gray 500-600
- Card Backgrounds: White
- Borders: Gray 200-300
- Mineral Tags: Red 50 background, Red 700 text, Red 200 border

**Dark Mode:**
- Background: Gray gradients (800-900)
- Text Primary: White
- Text Secondary: Gray 400
- Card Backgrounds: Gray 800
- Borders: Gray 600-700
- Mineral Tags: Red 900/30 background, Red 300 text, Red 700 border

**Specialty Effects:**
- Animated Gradient Borders: Conic gradient with metallic and red hues (#8B0000 → #FA8072 → #DCDCDC → #696969) rotating at 8s duration, with blur overlay for depth

## Typography

**Font System:** System font stack for optimal performance
- Primary: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell'
- Monospace (SKU codes): Font-mono stack

**Type Scale:**
- Header Title: 2xl (24px), Bold
- Subtitle: lg (18px), Normal
- Card Titles: sm (14px), Semibold
- Body Text: sm (14px), Normal
- Metadata/SKU: xs (12px), Mono
- Labels: sm (14px), Gray tones

## Layout System

**Spacing Primitives:** Tailwind units of 1, 2, 3, 4, 6, 8
- Card padding: p-3 (12px)
- Section padding: p-4 (16px)
- Card gaps: gap-3 (12px)
- Component spacing: space-y-4 (16px)

**Grid Structure:**
- Mobile: 2-column grid (grid-cols-2)
- Card aspect ratio: Square for images (aspect-square)
- Modal: Max-width 2xl (672px)

**Container Strategy:**
- Full-width layouts with consistent 16px horizontal padding (px-4)
- Sticky header positioned at top-1 to account for red brand stripe
- Modal overlays with backdrop blur for depth

## Component Library

### Header Components
**Sticky Header (top-1 z-10):**
- Red brand stripe (bg-red-600, py-3) with logo and dark mode toggle
- Subtitle section with specimen count
- Search input with icon and clear button
- Mineral filter dropdown with counts

**Search Input:**
- Left-aligned search icon (20px)
- Placeholder: "Search minerals, localities, SKU..."
- Right-aligned clear button (X icon) appears when active
- Focus ring: red-600, 2px

### Card Components
**Specimen Cards:**
- Animated gradient border wrapper (specimen-card class)
- Rounded corners (rounded-lg)
- Square image container with gray background
- Image hover: scale-110 transform with 300ms transition
- Content section (p-3) includes:
  - Title (2-line clamp)
  - Location with MapPin icon
  - Mineral tags (flex-wrap)
  - SKU code in monospace

**Mineral Tags:**
- Inline-block badges (px-2, py-0.5)
- Rounded corners
- Border styling
- Light/dark mode adaptive colors

### Modal Components
**Detail View:**
- Full-screen overlay (bg-black/70 with backdrop-blur)
- Centered modal (max-w-2xl)
- Red top border (border-t-4 border-red-600)
- Sticky modal header with close button
- Aspect-video image container (16:9)
- Content sections with icon headers (MapPin, Gem)
- Direct link button to e-rocks.com listing

### Interactive Elements
**Buttons:**
- Dark mode toggle: Red 700/800 backgrounds with white text, p-2 rounded-lg
- Close buttons: Hover state with subtle background, p-2 rounded-lg
- Link buttons: Red 600 with ChevronRight icon

**Form Controls:**
- Consistent focus rings (ring-2 ring-red-600)
- Border transitions on focus
- Dark mode adaptive backgrounds and borders

## Images

### Image Implementation
**Proxy Service:** All images use weserv.nl proxy for CORS handling and optimization
- Thumbnail: `w=400&h=400&fit=cover`
- Detail view: `w=800&h=600&fit=inside`
- Fallback: SVG placeholder with "No Image" text

**Image Behavior:**
- Lazy loading enabled
- Opacity transition on load (0.8 → 1.0)
- Object-fit cover for cards, contain for modals
- Error handling with graceful SVG fallback
- Hover zoom effect on card images

### Image Placement
- Primary: Square specimen photos in 2-column grid
- Secondary: Large aspect-video display in detail modal
- No hero images needed - this is a catalog interface

## Animations & Interactions

**Core Animations:**
- Gradient border rotation: 8s linear infinite using CSS @property
- Image hover zoom: scale-110, 300ms ease
- Theme transitions: 300ms on all color changes
- Opacity transitions: 300ms on image load

**Interaction States:**
- Hover: Background color changes, image scale
- Focus: Red ring indicators on inputs
- Active: Button press states with color darkening
- Loading: Smooth opacity reveals

**Animation Philosophy:** Minimal, purposeful motion. The rotating gradient borders provide visual interest without overwhelming the specimen photography. All other animations support usability (hover feedback, smooth transitions).

## Accessibility Considerations
- High contrast ratios in both light and dark modes
- Focus indicators on all interactive elements
- Icon+text combinations for clarity
- ARIA labels implicit through semantic HTML
- Keyboard navigation support through native elements
- Alt text for all images with fallback handling

## Mobile-First Considerations
- Touch-friendly tap targets (minimum 44x44px)
- 2-column grid optimized for mobile viewing
- Sticky header with condensed search/filter tools
- Full-screen modals for detail views
- Optimized image sizes for mobile bandwidth

## Design Consistency Rules
1. Always use red-600 for brand elements and primary actions
2. Maintain 2-column grid for specimen display across all viewports
3. Apply animated gradient borders only to specimen cards
4. Use consistent 16px padding for all major sections
5. Maintain MapPin and Gem icons for location and mineral indicators
6. Keep monospace font for all SKU displays
7. Ensure smooth dark mode transitions across all components