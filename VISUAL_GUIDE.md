# Dark Portfolio - Visual Guide

This guide shows you what each section looks like and where to find files.

---

## 🎬 Page Flow (Top to Bottom)

```
┌─────────────────────────────────────────────┐
│   LOADING SCREEN (2.7 seconds)              │
│   • Counter: 000 → 100                      │
│   • Rotating words: Design/Create/Inspire   │
│   • Progress bar with gradient              │
│   • Auto-transitions when complete          │
└─────────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────┐
│   NAVIGATION (Fixed at Top)                 │
│   ┌───────────────────────────────────────┐ │
│   │ [Logo] | Home Work Resume | Say hi    │ │
│   └───────────────────────────────────────┘ │
└─────────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────┐
│   HERO SECTION (Full Screen)                │
│   [HLS Video Background]                    │
│   COLLECTION '26                            │
│   Dilpreet                                  │
│   A [Creative] developer lives in London.   │
│   Description text...                       │
│   [See Works] [Reach out...]                │
│   ↓ SCROLL ↓                                │
└─────────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────┐
│   SELECTED WORKS (Bento Grid)               │
│   Featured projects                         │
│   ┌──────────────────┐  ┌──────────┐        │
│   │ Automotive       │  │ Urban    │        │
│   │ Motion           │  │ Arch     │        │
│   │ (7 cols)         │  │(5 cols)  │        │
│   └──────────────────┘  └──────────┘        │
│   ┌──────────────────┐  ┌──────────┐        │
│   │ Human            │  │ Brand    │        │
│   │ Perspective      │  │ Identity │        │
│   │ (5 cols)         │  │(7 cols)  │        │
│   └──────────────────┘  └──────────┘        │
└─────────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────┐
│   JOURNAL (Blog Entries)                    │
│   Recent thoughts                           │
│   ┌────────────────────────────────────┐    │
│   │ [Img] React Performance...         │    │
│   │       5 min · Apr 2026             │    │
│   └────────────────────────────────────┘    │
│   ┌────────────────────────────────────┐    │
│   │ [Img] Building Scalable APIs...    │    │
│   │       8 min · Mar 2026             │    │
│   └────────────────────────────────────┘    │
│   (2 more entries...)                       │
└─────────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────┐
│   STATS (Achievements)                      │
│   20+                95+                200% │
│   Years          Projects              Satisfied │
│   Experience     Done                  Clients    │
└─────────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────┐
│   CONTACT / FOOTER                          │
│   [HLS Video Background - Flipped]          │
│   BUILDING THE FUTURE • BUILDING THE...     │ (Marquee)
│   Let's create something amazing            │
│   [Get in touch] →                          │
│   Twitter LinkedIn GitHub Dribbble          │
│   🟢 Available for projects                 │
│   © 2026 Dilpreet Singh                     │
└─────────────────────────────────────────────┘
```

---

## 🎨 Component Details & File Locations

### 1️⃣ Loading Screen
```
File: src/components/LoadingScreen.tsx
Duration: 2.7 seconds
Display:
  Top-left: "PORTFOLIO" label
  Center: Rotating word (Design/Create/Inspire)
  Bottom-right: Counter (000, 001, ... 100)
  Bottom: Progress bar with gradient fill
Triggered: Automatically on page load
Customizable:
  - Words array (line 4)
  - Duration (line 23)
  - Colors (line 50-55)
```

---

### 2️⃣ Navigation Bar
```
File: src/components/Navbar.tsx
Type: Fixed position (top-0)
Display: Always visible, floats at top-center
Components:
  [Logo] Logo "JA" with rotating gradient border
  [Divider] Vertical line separator
  [Menu] Home | Work | Resume (links)
  [Divider] Vertical line separator
  [Button] "Say hi" with gradient on hover
Behaviors:
  - Shows shadow when scrolled past hero
  - Active link highlighted
  - Buttons scale on hover
Customizable:
  - Nav items (line 31)
  - Logo initials (line 48)
  - "Say hi" link (line 65)
```

---

### 3️⃣ Hero Section
```
File: src/components/Hero.tsx
Type: Full-viewport section
Display:
  Background: HLS video (streaming)
  Overlay: Dark semi-transparent
  Content: Centered text
Components:
  - Eyebrow: "COLLECTION '26"
  - Name: "Dilpreet" (animated reveal)
  - Role Line: "A [Creative] developer..."
  - Bio: Description text
  - Buttons: [See Works] [Reach out...]
  - Scroll Indicator: Animated arrow
Animations:
  - GSAP name reveal (1.2s duration)
  - Framer Motion fade-in effects
  - Scroll indicator pulse
Customizable:
  - Name (line 36)
  - Roles array (line 4)
  - Bio text (line 54)
  - CTA button links (line 68-72)
  - Video URL (line 25)
```

---

### 4️⃣ HLS Video Player
```
File: src/components/HLSVideo.tsx
Type: Reusable component
Usage: Hero section, Contact footer
Features:
  - HLS stream support (hls.js)
  - Adaptive bitrate streaming
  - Safari native HLS fallback
  - Auto-play, muted, loop
  - Mobile-optimized (playsInline)
Props:
  src: HLS URL (.m3u8)
  className: Tailwind classes
  muted: boolean (default true)
  autoPlay: boolean (default true)
  loop: boolean (default true)
Customizable:
  - Video URL
  - Quality settings
  - HLS configuration (line 23-25)
```

---

### 5️⃣ Works Section (Bento Grid)
```
File: src/components/Works.tsx
Type: Project showcase grid
Display:
  Header: "Featured projects" with description
  Grid: 12-column responsive layout
  Cards: 4 projects with alternating column spans
Components:
  - Eyebrow: "SELECTED WORK"
  - Heading: "Featured projects"
  - Subtext: Description
  - Project Cards (4):
    1. Automotive Motion (7 cols)
    2. Urban Architecture (5 cols)
    3. Human Perspective (5 cols)
    4. Brand Identity (7 cols)
  - "View all work" button
Hover Effects:
  - Card scales 1.02x
  - Background overlay fades in
  - Gradient border appears on label
Customizable:
  - Project titles (line 7-20)
  - Column spans (colSpan property)
  - Gradient colors (color property)
  - Number of projects (add/remove items)
```

---

### 6️⃣ Journal Section
```
File: src/components/Journal.tsx
Type: Blog entry showcase
Display:
  Header: "Recent thoughts"
  Grid: 2-column responsive (1 col mobile)
  Cards: 4 horizontal pill-shaped entries
Components per Entry:
  - Image: Rounded circle (80x80px)
  - Title: Article headline
  - Metadata: Read time + date
  - Arrow: Animated hover indicator
  - Hover State: Background color change
Animations:
  - Staggered entrance animations
  - Arrow bobs up/down on hover
  - Scale 1.02 on hover
Customizable:
  - Entry titles (line 6)
  - Images (image property)
  - Read times (readTime)
  - Dates (date)
  - Number of entries (add/remove items)
```

---

### 7️⃣ Stats Section
```
File: src/components/Stats.tsx
Type: Achievement showcase
Display:
  Layout: 3-column grid (responsive)
  Items: 3 statistics
Components per Stat:
  - Number: Large typography (text-5xl to text-7xl)
  - Label: Uppercase label
  - Animation: Entrance on view
Stats (Default):
  1. 20+ Years Experience
  2. 95+ Projects Done
  3. 200% Satisfied Clients
Animations:
  - Fade-in on scroll
  - Staggered delays per column
  - Number counting effect (optional)
Customizable:
  - Stats array (line 50)
  - Numbers (number property)
  - Labels (label property)
  - Animation timing (line 24-26)
```

---

### 8️⃣ Contact / Footer
```
File: src/components/Contact.tsx
Type: CTA + footer section
Display:
  Background: HLS video (flipped) + dark overlay
  Content: Centered CTA + footer bar
Components:
  - Marquee: "BUILDING THE FUTURE •" (infinite)
  - Heading: "Let's create something amazing"
  - CTA Button: "Get in touch" (email link)
  - Social Links: Twitter, LinkedIn, GitHub, Dribbble
  - Availability: Green pulsing dot + "Available"
  - Copyright: © 2026 Dilpreet Singh
Animations:
  - GSAP marquee (40s duration, -50 xPercent)
  - Framer Motion fade-in
  - Pulsing availability indicator
  - Button hover scale
Customizable:
  - CTA text (line 51-53)
  - Email address (line 51)
  - Social links (line 69-72)
  - Marquee text (line 29)
  - Video URL (line 24)
```

---

## 🎯 Where to Find Things

### Color Changes
📝 File: `src/styles/index.css`
```css
:root {
  --bg: 0 0% 4%;           /* Background */
  --surface: 0 0% 8%;      /* Cards */
  --text: 0 0% 96%;        /* Text */
  --muted: 0 0% 53%;       /* Gray text */
  --stroke: 0 0% 12%;      /* Borders */
}
```

### Animations
📝 File: `src/styles/index.css`
```css
@keyframes scroll-down { ... }
@keyframes role-fade-in { ... }
@keyframes gradient-shift { ... }
@keyframes marquee { ... }
```

### Typography
📝 File: `src/styles/fonts.css`
- Instrument Serif (display)
- Inter (body)

### Tailwind Config
📝 File: `tailwind.config.js`
- Custom colors
- Animation definitions
- Font families

### Component Files
```
src/components/
├── LoadingScreen.tsx    ← Loading animation
├── Navbar.tsx           ← Navigation
├── Hero.tsx             ← Hero + roles
├── HLSVideo.tsx         ← Video player
├── Works.tsx            ← Bento grid
├── Journal.tsx          ← Blog entries
├── Stats.tsx            ← Statistics
└── Contact.tsx          ← Footer
```

---

## 🎬 Animation Timeline

```
0.0s   → Page loads
        LoadingScreen appears (z-[9999])

0.3s   → Navbar fades in and slides down
        Hero animates from behind loading screen

2.7s   → Loading counter reaches 100
        Loading screen fades out (400ms delay)

3.1s   → Hero fully visible
        GSAP animations begin

3.2s   → Name reveal animation (1.2s duration)
        Text blur-in effects start

4.4s   → All hero animations complete
        User can scroll

4.4s+ → Intersection Observer triggers section animations
        as user scrolls through page

When scrolling down:
→ Works section fades in
→ Journal section fades in
→ Stats section fades in
→ Contact section fades in

At bottom:
→ Marquee loops forever
→ Availability dot pulses
→ All elements responsive to viewport
```

---

## 📱 Responsive Breakpoints

All sections adapt at these widths:

```
Mobile   < 768px
├─ 1 column layouts
├─ Smaller fonts
├─ Reduced padding
└─ Simplified navigation

Tablet   768px - 1024px
├─ 2 column layouts
├─ Medium fonts
├─ Balanced spacing
└─ Full navigation

Desktop  1024px - 1536px
├─ Full bento grids
├─ Large fonts
├─ Generous spacing
└─ All features visible

Ultra    > 1536px
├─ Maximum width containers
├─ Largest fonts
├─ Full-featured layout
└─ Optimized spacing
```

---

## 🎨 Color Swatches

### Default Dark Theme
```
Background:    #0A0A0A (0 0% 4%)
Surface:       #141414 (0 0% 8%)
Text Primary:  #F5F5F5 (0 0% 96%)
Text Muted:    #888888 (0 0% 53%)
Borders:       #1F1F1F (0 0% 12%)

Accent Gradient:
  Start: #89AACC (light blue)
  End:   #4E85BF (dark blue)
```

---

## 📊 Layout Grid

```
Hero Section (Full Screen):
┌─────────────────────────────────────────┐
│  16px padding (mobile)                  │
│  40px padding (tablet)                  │
│  64px padding (desktop)                 │
│                                         │
│    Centered content area                │
│                                         │
└─────────────────────────────────────────┘

Works Grid (12 columns):
┌─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─┐
│ Col 1   Col 2   Col 3  │ (mobile: 1 col)
│ Col 4   Col 5   Col 6  │
│ ...                     │ (tablet: 2-4 cols)
│ Col 7   Col 8           │
│ Col 9   Col 10          │ (desktop: 7-5-5-7)
│ ...                     │
└─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─┘

Max width: 1200px (Works/Contact)
           Responsive to screen size
```

---

## 🎯 Summary

This visual guide shows:
✅ What each section looks like
✅ Where to find each component
✅ How animations work
✅ Responsive behavior
✅ Color system
✅ Grid layouts

Refer back to this when customizing!

---

**For code examples and detailed explanations, see:**
- DARK_PORTFOLIO_README.md (Features & Customization)
- DARK_QUICKSTART.md (Fast Setup)
- MIGRATION_GUIDE.md (From Old Portfolio)
