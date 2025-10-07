# CurAIte (큐레잇) Design Guidelines

## Design Approach

**Selected Approach:** Reference-Based with Modern Korean Startup Aesthetics

Drawing inspiration from Toss, Karrot, and Notion for their youthful, approachable design that resonates with Korean millennials and Gen Z. The design should feel friendly yet credible—like a trusted senior recommending tools to juniors.

**Core Design Principles:**
- Approachable yet professional
- Clear information hierarchy for easy scanning
- Playful without being childish
- Mobile-first responsive design

## Color Palette

**Primary Colors (Brand Identity):**
- Primary Brand: 260 75% 55% (vibrant purple - AI/tech association)
- Primary Dark: 260 75% 45% (for hover states)

**Neutral Scale:**
- Background Light: 0 0% 98%
- Background Dark: 240 10% 8%
- Surface Light: 0 0% 100%
- Surface Dark: 240 8% 12%
- Border Light: 240 6% 90%
- Border Dark: 240 8% 20%
- Text Primary Light: 240 10% 15%
- Text Primary Dark: 0 0% 95%
- Text Secondary Light: 240 5% 45%
- Text Secondary Dark: 240 5% 65%

**Accent Colors:**
- Success: 142 70% 45% (for positive actions)
- Warning: 38 90% 55% (for attention items)
- Info: 210 75% 55% (for informational cards)

**Semantic Colors:**
- Free Tools: 142 70% 45% (green)
- Student Discount: 210 75% 55% (blue)
- Paid Tools: 260 75% 55% (purple)

## Typography

**Font Families:**
- Primary (Korean + Latin): 'Pretendard Variable', -apple-system, BlinkMacSystemFont, system-ui, sans-serif
- Fallback: 'Noto Sans KR', sans-serif

**Type Scale:**
- Hero Display: text-6xl (60px) font-bold leading-tight
- Page Title: text-4xl (36px) font-bold
- Section Heading: text-3xl (30px) font-bold
- Card Title: text-xl (20px) font-semibold
- Body Large: text-lg (18px) font-normal
- Body: text-base (16px) font-normal
- Caption: text-sm (14px) font-normal
- Label: text-xs (12px) font-medium uppercase tracking-wide

**Korean Typography Considerations:**
- Slightly increased line-height (1.7-1.8) for better 한글 readability
- Font-weight should be slightly heavier (500-600) for Korean text visibility

## Layout System

**Spacing Primitives:**
Core spacing units: 2, 4, 6, 8, 12, 16, 20, 24, 32
- Micro spacing: p-2, gap-2 (8px)
- Standard spacing: p-4, p-6, gap-4 (16px, 24px)
- Section spacing: py-12, py-16, py-20 (48px, 64px, 80px)
- Large gaps: py-24, py-32 (96px, 128px)

**Container Widths:**
- Max content width: max-w-7xl (1280px)
- Form containers: max-w-2xl (672px)
- Card grids: max-w-6xl (1152px)

**Grid System:**
- Feature cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Tool recommendations: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Admin dashboard: grid-cols-1 lg:grid-cols-2 xl:grid-cols-3

## Component Library

**Navigation:**
- Fixed header with logo (left), navigation links (center), CTA button (right)
- Height: h-16 to h-20
- Subtle shadow or border-bottom for depth
- Sticky positioning on scroll

**Buttons:**
- Primary: Solid purple background, white text, rounded-lg
- Secondary: Outline style with purple border, purple text
- Ghost: No border, purple text, hover background
- Sizes: Small (px-4 py-2), Medium (px-6 py-3), Large (px-8 py-4)
- All buttons: font-semibold, transition-all duration-200

**Cards:**
- Rounded corners: rounded-xl (12px)
- Subtle shadow: shadow-sm with hover:shadow-md
- Padding: p-6 to p-8
- Background: Surface color with subtle border
- Hover: Slight lift effect (transform translateY(-2px))

**Forms:**
- Input fields: rounded-lg, px-4 py-3, border with focus ring
- Labels: text-sm font-medium mb-2
- Form containers: bg-surface with p-8, rounded-xl, shadow
- Validation: Inline error messages in red-500
- Success states: Green border and checkmark icon

**Feature Cards (Landing Page):**
- Large icons or emoji: text-4xl mb-4
- Title: text-xl font-semibold mb-3
- Description: text-base text-secondary leading-relaxed
- Aspect ratio: Vertical cards with consistent height

**Tool Cards (Recommendation):**
- Tool name: text-lg font-semibold
- Category badge: Rounded pill with category color
- Price indicator: Prominent badge (Free/학생할인/유료)
- Description: 2-3 lines with ellipsis
- CTA buttons: "자세히 보기" and "저장" side by side
- Border-left accent in primary color

**Admin Dashboard:**
- Tab navigation: Horizontal tabs with active underline
- Data tables: Striped rows, hover states, sortable headers
- Action buttons: Small icon buttons in last column
- Empty states: Centered message with illustration suggestion

**Partner Inquiry Section:**
- Two-column layout on desktop: Left (info text), Right (form)
- Single column on mobile
- Form: bg-surface with border, p-8, rounded-xl
- Callout box for umbrella ad program with border-l-4 in accent color

## Images

**Hero Section:**
- Large hero image showing diverse college students using laptops/tablets with AI interfaces
- Image treatment: Subtle gradient overlay (purple to transparent) for text readability
- Alt placement: Text overlay on left or center, image covers right 50%
- Style: Modern, bright, inclusive photography

**Feature Section:**
- Icon-based approach (no photos needed)
- Use playful gradient icons or illustrations for the "왜 CurAIte를 써야 하나요?" cards

**Admin Dashboard:**
- No images needed—focus on data clarity

**Recommendation Page:**
- Tool logos/icons (when available) as small circular avatars
- Placeholder: Gradient circle with tool initial

## Visual Enhancements

**Gradients (Minimal Use):**
- Hero section background: Subtle purple gradient (top) to white
- Card hover effects: Subtle gradient overlay
- Primary button: Optional gradient from primary to primary-dark

**Animations (Sparingly):**
- Button hover: Scale 1.02, shadow increase
- Card hover: translateY(-4px), shadow-lg
- Page transitions: Fade in with slight upward motion
- Form submission: Loading spinner, success checkmark animation
- NO scroll-triggered animations or parallax

**Depth & Shadows:**
- Elevation levels: shadow-sm (default), shadow-md (hover), shadow-lg (active/important)
- Dark mode: Use subtle borders instead of heavy shadows

**Accessibility:**
- All interactive elements: min 44px touch target
- Color contrast ratio: Minimum 4.5:1 for text
- Focus states: 2px purple ring with offset
- Dark mode: Maintain consistent experience with adjusted colors

## Page-Specific Guidance

**Landing Page:**
- Hero: Full-width section with background gradient, py-20 to py-32
- 5-6 comprehensive sections: Hero, Features, How It Works, Student Benefits, Partner Info, Footer
- Generous whitespace between sections (py-16 to py-24)
- Feature cards in 3-column grid
- Partner inquiry as distinct section before footer

**Onboarding Page:**
- Centered form: max-w-2xl
- Progress indicator (optional): Step 1 of 1 or percentage
- Form background: Surface color with elevated card
- Generous padding around form (p-8 to p-12)

**Recommendation Page:**
- Page title with user's major/goal displayed
- Tool cards in responsive grid: 1/2/3 columns
- Sticky header with filter/sort options (optional)
- Each card: Consistent height, aligned CTAs at bottom

**Admin Dashboard:**
- Sidebar navigation (desktop) or top tabs (mobile)
- Clean data tables with alternating row colors
- Action buttons aligned right in each row
- Pagination at bottom of tables
- Stats cards at dashboard top showing key metrics