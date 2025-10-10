# Design Guidelines for Guli Brand Landing Page

## Design Approach
**Reference-Based Approach**: Drawing inspiration from premium textile industry websites (kgtex.ru) and professional manufacturing presentations. The design balances industrial professionalism with modern web aesthetics, creating trust through clean layouts and quality imagery.

## Core Design Principles
- **Professional Industrial Aesthetic**: Clean, structured layouts that convey manufacturing expertise
- **Visual Credibility**: High-quality product photography and process visualization
- **Mobile-First Responsive**: Seamless experience across all devices
- **Smooth Interactions**: Subtle animations that enhance without distracting

## Color Palette

**Primary Colors:**
- Navy Blue: 210 22% 31% (Professional, trustworthy base)
- Warm Orange: 27 79% 52% (Energy, craftsmanship accent)

**Supporting Colors:**
- Light Silver: 200 15% 93% (Clean backgrounds, sections)
- Dark Slate: 210 20% 25% (Body text, headings)
- Emerald Green: 145 63% 42% (Success states, CTAs)
- Pure White: 0 0% 100% (Primary background)

**Dark Mode**: Not required for this industrial/professional context

## Typography

**Font Stack:**
- Primary: Montserrat (600, 700 for headings)
- Secondary: Open Sans (400, 600 for body text)
- Load via Google Fonts CDN

**Hierarchy:**
- H1: 48px/56px (mobile: 32px/40px) - Hero headlines
- H2: 36px/44px (mobile: 28px/36px) - Section titles
- H3: 24px/32px (mobile: 20px/28px) - Subsections
- Body: 16px/28px - Readable content
- Small: 14px/24px - Captions, metadata

## Layout System

**Spacing Scale**: Tailwind units of 4, 6, 8, 12, 16, 20, 24 (focusing on even multiples for industrial precision)
- Section padding: py-20 lg:py-32
- Component spacing: gap-8 lg:gap-12
- Container: max-w-7xl mx-auto px-4 md:px-6

**Grid System:**
- Product catalog: 1 column mobile, 2-3 columns tablet/desktop
- Features/Steps: Stacked mobile, 2-4 columns desktop
- Full-width hero with contained content

## Component Library

### Navigation
- Fixed header with company logo (Guli Brand)
- Transparent on hero, solid navy on scroll
- Mobile: Hamburger menu with smooth slide-in
- Desktop: Horizontal menu with subtle hover underlines

### Hero Section
- Full-width background image showcasing textile manufacturing
- Centered overlay content with gradient backdrop
- Large headline + subheadline + dual CTA buttons
- Height: 85vh desktop, 70vh mobile
- Texture overlay (subtle fabric pattern at 5% opacity)

### Product Catalog Cards
- Clean white cards with subtle shadow
- Product image (4:3 ratio)
- Title, brief description, "Learn More" link
- Hover: Lift effect (translateY -4px, shadow-lg)
- Filter buttons: Pill-style with orange active state

### Process/Steps Section
- Timeline-style or numbered cards
- Icons representing each stage
- Diagonal connecting lines (optional)
- Progress indicators with orange accent

### Contact Form
- Two-column layout (form left, info right) on desktop
- Stacked on mobile
- Input fields: Border style with focus orange outline
- Primary button: Emerald green with white text
- WhatsApp integration mention

### Floating WhatsApp Button
- Fixed position: bottom-right (24px from edges)
- Orange circular button (56px diameter)
- WhatsApp icon in white
- Pulse animation on page load
- Smooth scale on hover (1.1x)
- Links to: wa.me/996702015911
- Z-index: 50

## Animations

**Scroll Animations** (use Intersection Observer):
- Fade-up on scroll: Sections appear with 30px upward motion
- Stagger delay: 100ms between card elements
- Duration: 600ms with ease-out

**Hover Effects:**
- Cards: Subtle lift + shadow enhancement
- Buttons: Background darkening (10% opacity overlay)
- Images: Slight zoom (1.05x scale)

**Page Load:**
- Hero content: Fade-in cascade (heading → subheading → CTAs)
- Navigation: Slide down from top
- Floating button: Delayed entrance with bounce

## Images

### Required Images:
1. **Hero Background**: Large industrial textile factory interior or fabric rolls (1920x1080, optimized)
2. **About Section**: Factory floor or craftspeople at work (1200x800)
3. **Product Catalog**: 6-8 product shots of second-layer clothing items (800x600 each)
4. **Process Section**: Manufacturing process photos for each step (600x400)
5. **Texture Overlays**: Subtle fabric texture patterns for backgrounds

### Image Treatment:
- Overlay: Dark gradient (navy to transparent) at 40% opacity on hero
- Product images: Clean white backgrounds or lifestyle shots
- Lazy loading for performance
- WebP format with PNG fallbacks

## Unique Design Elements

**Fabric Texture Integration:**
- Subtle fabric weave pattern overlay on hero section
- Diagonal stripe accents in section dividers
- Thread-like connecting lines in process timeline

**Professional Trust Markers:**
- Factory address displayed prominently in footer
- Quality/certification badges (if applicable)
- Years of experience counter
- Client logos section (if available)

## Vercel Optimization Structure

**File Organization:**
```
/public
  /images (all optimized images)
  /fonts (if self-hosting)
/styles
  globals.css (Tailwind + custom)
vercel.json (routing config)
package.json
```

**Performance:**
- Next.js Image component for optimization
- Lazy loading below fold
- Minimal JavaScript bundles
- CSS purging via Tailwind

## Mobile Considerations

**Breakpoints:**
- Mobile: < 768px (single column, stacked)
- Tablet: 768px - 1024px (2 columns)
- Desktop: > 1024px (full layout)

**Touch Targets:**
- Minimum 44px for buttons/links
- Increased padding on mobile forms
- Larger floating WhatsApp button on mobile (64px)

**Navigation:**
- Full-screen mobile menu overlay
- Simplified sections ordering
- Sticky floating button always visible