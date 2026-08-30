# Design System - Yang Jiahe Academic Portfolio

## Overview

This is a professionally designed minimal academic website that balances simplicity with intentional visual hierarchy. The design uses careful typography, restrained color, and thoughtful spacing to create an academic atmosphere. It is NOT an unstyled document—it feels like a carefully crafted professor's or researcher's personal homepage.

## Core Design Philosophy

- **Minimal Yet Designed**: Simplicity without appearing unstyled
- **Academic Professional**: University professor/researcher aesthetic
- **Hierarchical**: Clear visual relationships through typography and color
- **Restrained**: One accent color used strategically
- **Spacious**: Generous whitespace that feels intentional, not empty

## Visual Language

### Color Palette

**ONE Academic Blue Accent**:
- **Accent Color**: #2563eb (professional, trustworthy blue)
- Used for: YANG JIAHE name, section titles, email link, active navigation states

**Core Colors**:
- **Primary Background**: #ffffff (pure white)
- **Primary Text**: #1a1a1a (near-black)
- **Secondary Text**: #6b7280 (medium gray)
- **Tertiary Text**: #9ca3af (light gray for metadata)
- **Borders**: #e5e7eb (soft gray)
- **Border Light**: #f3f4f6 (very light gray)
- **Placeholder Background**: #f9fafb (off-white)

**Design Notes**:
- One color system provides unity
- Blue accent draws attention to important elements
- Grayscale progression creates natural hierarchy
- No multiple accent colors
- No gradients or complex color mixing

### Typography

**Type System**:
- **Font Family**: System fonts (San Francisco, Segoe UI, Helvetica Neue, etc.)
- **Font Weights**: 400 (body), 500 (secondary), 600 (strong), 700 (headings)
- **Letter Spacing**: Increased for uppercase elements (0.08em–0.12em)
- **Line Height**: 1.6 (body), 1.8 (comfortable reading), 1.1 (headings)

**Typographic Hierarchy** (CRITICAL):

1. **YANG JIAHE** (3rem, 700 weight, academic blue)
   - Largest element, dominant presence
   - Immediately identifies the person
   - Uses accent color to draw attention

2. **Section Titles** (1.1rem, 700 weight, academic blue)
   - EDUCATION, INTERNSHIP, HOBBY
   - Clearly distinguishable from body text
   - Blue color signals new section

3. **University/Company Names** (1.05rem, 700 weight, primary text)
   - Strong visual presence
   - Semibold/bold to stand out

4. **Degree/Role Labels** (0.95rem, 500 weight, secondary gray)
   - Secondary information
   - Smaller than institution names
   - Medium gray color

5. **Dates/GPA/Metadata** (0.85rem, 400 weight, tertiary gray)
   - Smallest text elements
   - Lightest color
   - Does not compete with main content

6. **Body Text** (0.95rem, 400 weight, primary text)
   - Comfortable reading size
   - Default weight
   - Clear line height (1.8)

### Spacing & Sizing

**Vertical Spacing**:
- **Section Padding**: 6rem (desktop), 4rem (tablet), 3rem (mobile)
- **Section Divider**: 3rem margin (subtle separation)
- **Entry Padding**: 2.5rem per entry with light borders between

**Horizontal Spacing**:
- **Container Max Width**: 1200px
- **Container Padding**: 2rem (desktop), 1.5rem (tablet), 1rem (mobile)
- **Grid Gaps**: 4rem (introduction), 2rem (education/internship), 2.5rem (hobby)

**Sizing**:
- **Logo Size**: 90px × 90px square
- **Profile Photo**: Maximum 380px wide, square
- **Hobby Photos**: Responsive but always 1:1 square aspect ratio

### Visual Elements

- **Borders**: Thin 1px lines in soft gray (#e5e7eb)
- **Light Borders**: Very subtle (#f3f4f6) between entries
- **Shadows**: None (intentionally flat aesthetic)
- **Rounded Corners**: None (all sharp corners for academic feel)
- **Dividers**: Horizontal 1px line between major sections
- **Placeholder Backgrounds**: Soft off-white (#f9fafb)

## Layout Structure

### One-Page Architecture
The website is a single index.html with four major sections. Do NOT create separate HTML pages.

### Navigation

**Desktop Layout**:
- Sticky navigation bar
- LEFT HALF: Mostly empty space
- RIGHT HALF: Four navigation items (INTRODUCTION, EDUCATION, INTERNSHIP, HOBBY)
- Items evenly distributed across right side with 3rem gap

**Styling**:
- Small uppercase text (0.85rem)
- Letter spacing: 0.08em
- Default: Primary text color
- Hover: Academic blue with opacity change
- Active: Academic blue with 2px underline

**Behavior**:
- Smooth scroll to sections (CSS scroll-behavior: smooth)
- Active state updates based on scroll position
- Underline indicator shows current section

**Mobile/Tablet**:
- Navigation centered
- Smaller font size (0.75rem on mobile)
- Maintains right-side alignment where possible
- Underline still visible when active

### Section 01: Introduction

**Layout**:
- Two-column grid on desktop (photo left, text right)
- Grid ratio: 1fr 1.3fr (text column slightly wider)
- Gap: 4rem between columns
- Stack vertically on mobile (photo on top)

**Photo (Left Column)**:
- Maximum 380px wide
- Always 1:1 aspect ratio (square)
- Centered in column
- Placeholder background when missing

**Text (Right Column)**:
- YANG JIAHE: 3rem, 700 weight, academic blue
- Dominant visual element
- Immediate name recognition

- Master's Student: 1.1rem, 600 weight, primary text
- University/Program: 0.95rem, 400 weight, secondary gray

- Personal Introduction: 0.95rem, readable line-height (1.8)

- Email Link: yangjiahe10825@gmail.com
  - Clickable email link (mailto:)
  - Academic blue color
  - Subtle underline on hover
  - 0.95rem, 500 weight

- Selected Coursework: Uppercase label, small font
  - Three course entries
  - Clean list formatting
  - No bullets or icons

**Desktop Alignment**:
- Text visually aligns with photo height
- Introduction does not extend far below photo
- Professional academic profile appearance

### Section 02: Education

**Section Title**:
- EDUCATION in academic blue
- 1.1rem, 700 weight
- Clear visual separation from entries

**Layout**:
- Stacked horizontal entries
- NO cards, NO three columns
- Grid: 90px logo + text details
- Each entry gets 2.5rem padding top/bottom
- Light border (1px) between entries, not after last

**Each Entry**:
- Logo (90×90px): Small university logo in light background
- University Name: 1.05rem, 700 weight, primary text
  - Example: "National University of Singapore"
  
- Degree Label: 0.95rem, 500 weight, secondary gray
  - Example: "M.Sc. · Transportation and Urban Mobility"
  
- Collaboration: 0.85rem, tertiary gray, italic
  - (If applicable)
  - Example: "In collaboration with University of Tennessee"
  
- Metadata: 0.85rem, tertiary gray
  - Dates and GPA: "AUG 2025 — MAY 2027 · GPA 4.56 / 5.00"
  - All on one line separated by bullet

**Visual Hierarchy**:
- Institution name is dominant
- Degree is secondary
- Dates/GPA are minimal and metadata-like
- Does NOT feel like a resume card

### Section 03: Internship

**Section Title**:
- INTERNSHIP in academic blue
- Same styling as Education section title

**Layout**:
- Identical to Education layout
- Stacked horizontal entries
- Grid: 90px logo + text details
- Light borders between entries
- NO cards or shadows

**Each Entry**:
- Logo (90×90px): Small company logo in light background

- Company Name: 1.05rem, 700 weight, primary text
  - Example: "Volkswagen (China) Investment Co., Ltd."

- Role/Position: 0.95rem, 500 weight, secondary gray
  - Example: "General Purchasing · Purchasing Data Analysis"

- Description: 0.9rem, 400 weight, primary text
  - Readable line-height (1.7)
  - Multiple sentences describing work

- Period: 0.85rem, tertiary gray
  - Optional (can appear before or after description)

**Design Principle**:
- Use same visual language as Education
- Maintain consistent spacing and hierarchy
- Company name dominates, description supports
- Professional and academic feel

### Section 04: Hobby

**Section Title**:
- HOBBY in academic blue
- Same styling as Education/Internship section titles

**Desktop Layout** (CRITICAL):
- EXACTLY 4 columns in one horizontal row
- DO NOT use 2×2 grid on normal desktop screens
- All four photos MUST fit in one row

**Each Hobby Item**:
- Photo: Square, 1:1 aspect ratio
- All photos: Same dimensions, identical size
- Spacing: 2.5rem gap between columns
- Label: Hobby name directly below photo
  - Centered text
  - Uppercase
  - 0.85rem, 600 weight
  - Small and understated

**Order**:
1. [Photo] DANCE
2. [Photo] HIKING
3. [Photo] PHOTOGRAPHY
4. [Photo] MUSIC

**Mobile Responsive**:
- Tablet (600-900px): 2×2 grid layout
- Mobile (<600px): 2×2 grid layout
- Each photo maintains 1:1 aspect ratio

**Design Notes**:
- Visual section, breaks from text-heavy Education/Internship
- Photos should be high quality
- Placeholder backgrounds for missing images
- Clean, gallery-like presentation

## Responsive Design

### Breakpoints
- **Desktop**: 900px and above
- **Tablet**: 600px to 900px
- **Mobile**: Below 600px
- **Small Phone**: Below 400px

### Responsive Rules
- Content remains readable at all sizes
- No horizontal overflow
- Typography scales gracefully
- Hobby grid: 4 columns (desktop) → 2×2 (tablet/mobile)
- Introduction: 2 columns (desktop) → 1 column stacked (mobile)
- Navigation remains functional at all sizes

## Image Handling

### Missing Image Graceful Degradation
**Critical**: The website must look intentional and clean when image files are missing. Do NOT show broken image icons.

- **Placeholder Background**: Light gray (#f5f5f5)
- **Placeholder Styling**: Centered placeholder text in appropriate color (#999999)
- **Handled via JavaScript**: Images that fail to load display a clean placeholder div
- **Placeholder Text**: "Profile Image", "Logo", or "Photo" (context-dependent)

### Image Paths
All images use relative paths:
- `assets/profile/profile.jpg` — Profile photograph
- `assets/education/csust-logo.png` — CSUST logo
- `assets/education/nus-logo.png` — NUS logo
- `assets/education/oslomet-logo.png` — Oslo Met logo
- `assets/internship/volkswagen-logo.png` — Volkswagen logo
- `assets/internship/audi-logo.png` — Audi logo
- `assets/hobbies/dance.jpg` — Dance photo
- `assets/hobbies/hiking.jpg` — Hiking photo
- `assets/hobbies/photography.jpg` — Photography photo
- `assets/hobbies/music.jpg` — Music photo

### Image Replacement
To replace any image, simply place a new image file at the exact path. The website will automatically use the new image.

## Interactions

### Allowed Interactions
- Smooth scrolling (native CSS `scroll-behavior: smooth`)
- Navigation link state changes (underline on active)
- Subtle opacity transitions on image hover (0.3s ease)
- Subtle underline transitions on nav link hover

### Forbidden Interactions
- No parallax effects
- No entrance animations
- No page transitions
- No loading animations
- No cursor effects
- No animated backgrounds
- No zoom effects
- No dramatic transitions

## CSS Architecture

### File Structure
- `style.css` — All styling in a single file, organized into sections
- **No preprocessing** (no SASS, LESS, PostCSS)
- **No frameworks** (no Bootstrap, Tailwind, etc.)

### CSS Organization
1. Reset and base styles
2. Navigation bar
3. Main container
4. Section base styles
5. Section 01: Introduction
6. Section 02: Education
7. Section 03: Internship
8. Section 04: Hobby
9. Responsive design (media queries)

### Naming Convention
- Clear, semantic class names: `.section-introduction`, `.education-entry`, `.hobby-grid`
- Avoid single-letter or cryptic names
- Use BEM-inspired naming for clarity: `.element__child`

## JavaScript

### File: script.js
- **Navigation**: Smooth scroll to sections, active link detection
- **Image Handling**: Graceful placeholder display for missing images
- **Hover Effects**: Subtle opacity transitions on images
- **No dependencies**: Pure vanilla JavaScript

### Key Functions
- `setupNavigation()` — Set up click handlers and active state
- `updateActiveNavLink()` — Update navigation based on scroll position
- `handleMissingImages()` — Graceful image error handling
- `addHoverEffects()` — Subtle hover interactions

## Future Modifications

### Before Making Changes
1. Read this DESIGN.md completely
2. Understand the typographic hierarchy
3. Preserve the academic blue accent color
4. Maintain the professional spacing and layout
5. Do NOT remove or change section structure

### Design Principles to Preserve
- **One Accent Color**: Keep academic blue (#2563eb) as the only non-grayscale color
- **Hierarchy**: Maintain clear typographic hierarchy with distinct font sizes/weights
- **Spacing**: Keep generous whitespace and consistent grid spacing
- **Typography**: Do not mix multiple fonts or change the weight/size hierarchy
- **Professional Feel**: Maintain academic, clean, intentional aesthetic
- **Grid System**: Preserve logo sizes (90px), spacing ratios, and container widths

### Allowed Modifications
- Change text content (coursework, job descriptions, etc.)
- Add new education/internship entries (follow existing format exactly)
- Replace image files with higher quality versions
- Adjust typography sizes by small amounts (±0.1rem maximum)
- Add new hobbies (must maintain 4-column desktop layout)
- Fix bugs or improve accessibility
- Update email or contact information

### PROHIBITED Modifications
- DO NOT change accent color to multiple colors
- DO NOT introduce gradients, shadows, or rounded corners
- DO NOT add decorative elements or icons
- DO NOT change the navigation to center-aligned
- DO NOT turn entries into cards
- DO NOT remove the two-column introduction layout on desktop
- DO NOT change hobby section to 2×2 on desktop
- DO NOT modify font family or weight hierarchy
- DO NOT introduce new color palette
- DO NOT add animations or transitions beyond subtle hover effects
- DO NOT create separate pages (must remain single-page)
- DO NOT add external dependencies or npm packages

## Accessibility

- Use semantic HTML (`<nav>`, `<main>`, `<section>`, `<h1>`, etc.)
- Provide alt text for all images
- Maintain sufficient color contrast (white background + dark text)
- Ensure navigation is keyboard accessible
- Test with browser zoom at 150%+
- Test on screen readers (VoiceOver, NVDA)

## Performance

- No external dependencies
- No build process required
- CSS-only styling (no JavaScript-computed styles)
- Minimal JavaScript (no heavy computation)
- Optimized for GitHub Pages hosting
- Works offline and on slow connections

## GitHub Pages Deployment

- Use relative paths throughout
- No server-side processing
- No environment variables
- No build step required
- Push to GitHub and GitHub Pages auto-deploys
- Domain: `hadrickyang.github.io` (based on repository name)

---

**Last Updated**: August 2026
**Maintainer**: Yang Jiahe
**Status**: Production - First Complete Version
