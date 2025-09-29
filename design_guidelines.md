# Design Guidelines: Data Science & AI Portfolio

## Design Approach

**Reference-Based Approach** drawing inspiration from Linear's minimal professionalism, Stripe's restrained color usage, and modern data visualization aesthetics. This portfolio should communicate technical sophistication while remaining approachable and professional.

## Color Palette

**Dark Mode Primary** (Default):
- Background: 220 25% 8%
- Surface: 220 20% 12%
- Text Primary: 220 15% 95%
- Text Secondary: 220 10% 70%

**Brand Colors**:
- Primary: 200 85% 55% (Professional cyan-blue, data science association)
- Secondary: 280 70% 60% (Deep purple for accents, AI/ML connotation)
- Success/Accent: 160 70% 50% (Teal for highlights)

**Light Mode**:
- Background: 220 25% 98%
- Surface: 220 15% 100%
- Text Primary: 220 25% 15%
- Text Secondary: 220 15% 40%
- Adjust saturation of brand colors: reduce by 10-15% for light mode

## Typography

**Font Families**:
- Primary: 'Inter' (Google Fonts) - for UI and body text
- Accent: 'JetBrains Mono' (Google Fonts) - for code snippets and technical elements

**Type Scale**:
- Hero Headline: text-6xl md:text-7xl lg:text-8xl font-bold
- Section Titles: text-4xl md:text-5xl font-bold
- Card Titles: text-2xl md:text-3xl font-semibold
- Body: text-base md:text-lg
- Small/Meta: text-sm

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 8, 12, 16, 24 (p-2, h-8, gap-4, py-12, etc.)

**Container Strategy**:
- Full-width sections with max-w-7xl inner containers
- Content-focused areas: max-w-5xl
- Vertical section padding: py-16 md:py-24 lg:py-32

**Grid System**:
- Project cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Feature highlights: grid-cols-1 lg:grid-cols-2
- Mobile-first, always stack to single column on small screens

## Component Library

### Hero Section
- Asymmetric layout with large typography on left, abstract data visualization pattern on right
- "Under Construction" banner: floating pill badge with pulsing dot indicator (subtle)
- Headline emphasizes "Data Science" and "AI" with gradient text treatment on those keywords
- Subheadline with professional tagline
- Dual CTA: Primary "View Projects" + Secondary "Get in Touch" with arrow icons

### Projects Showcase
- Card-based grid with hover elevation effects
- Each card structure: Project thumbnail/icon → Title → Tech stack tags → Brief description → "Coming Soon" overlay for placeholders
- Tech stack: Small badges with icons (Python, TensorFlow, PyTorch, etc.) using Font Awesome icons
- Staggered loading animation on scroll

### Contact Section
- Split layout: Form on left, contact info card on right
- Contact card includes: Email (with copy button), LinkedIn, GitHub, optional Twitter
- Form fields: Name, Email, Message with glassmorphism effect
- Professional headshot or abstract geometric avatar

### Under Construction Elements
- Top banner: Subtle, non-intrusive strip with "🚧 Site Under Development - More Projects Coming Soon"
- Project placeholders: Card skeletons with shimmer effect showing grid structure
- Footer notice: "Last updated: [Date] • More features in development"

## Visual Enhancements

**Backgrounds**:
- Subtle grid pattern overlay (1px lines, 10% opacity)
- Gradient mesh in hero (from primary to secondary, 20% opacity, blur-3xl)
- Section dividers with gradient borders

**Interactions** (Minimal):
- Card hover: translate-y-1 + shadow-xl elevation
- Button hover: built-in states only
- Smooth scroll behavior for navigation

**Icons**:
- Font Awesome via CDN for social icons and UI elements
- Custom project icons using simple geometric shapes in brand colors

## Images

**Hero Section**: 
- Right side: Abstract data visualization graphic - network nodes, flowing data streams, or geometric AI-inspired patterns (not a photo)
- Style: Gradient mesh with connecting lines, suggesting neural networks or data flow
- Color treatment: Primary and secondary brand colors with opacity variations

**Project Cards**:
- Placeholder: Generic data visualization thumbnails (charts, graphs, code editors)
- Future: Project-specific screenshots or generated visualizations

**About/Contact**:
- Professional headshot (circular, 200x200px) or geometric avatar pattern
- Background: Subtle texture or gradient, not busy

## Distinctive Features

- Code-inspired monospace accents for technical credibility
- Data visualization color palette (avoid generic purple-blue gradients)
- Asymmetric hero layout (not centered)
- Glassmorphism for contact cards and construction notices
- Technical badge system for skills/tech stack display

**Critical Viewport Management**: Hero uses 85vh, content sections use natural height with py-24 spacing, no forced 100vh sections beyond hero.