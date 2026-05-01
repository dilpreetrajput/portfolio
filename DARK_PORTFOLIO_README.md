# Dark Portfolio - Next Generation

A modern, dark-themed portfolio landing page built with React, Vite, TypeScript, GSAP, Framer Motion, and HLS video streaming.

## 🌟 Features

### 1. Loading Screen (2.7s)
- Animated counter: 000 → 100
- Rotating words: "Design", "Create", "Inspire"
- Accent gradient progress bar
- Smooth fade-out transition

### 2. Hero Section
- Full-viewport design with HLS video background
- Animated name reveal (GSAP)
- Rotating role words (every 2 seconds)
- CTA buttons with gradient hover effects
- Scroll indicator with animated highlight

### 3. Navigation Bar
- Fixed, floating pill design
- Logo with rotating accent border
- Smooth nav links with active states
- "Say hi" button with gradient hover

### 4. Selected Works (Bento Grid)
- 4 project cards with alternating layouts
- Hover animations with gradient overlays
- Halftone patterns on backgrounds
- Responsive grid (1 col → 12 col)

### 5. Journal Section
- 4 featured journal entries
- Horizontal pill design
- Images, read times, dates
- Hover animation with arrow indicator

### 6. Stats Section
- 3-column grid (20+ Years, 95+ Projects, 200% Satisfied)
- Animated number counters
- Responsive layout

### 7. Contact / Footer
- GSAP marquee text: "BUILDING THE FUTURE •"
- CTA section with gradient button
- Social links (Twitter, LinkedIn, GitHub, Dribbble)
- Green pulsing availability indicator
- Copyright info

## 🎨 Design System

### Colors (HSL-based)
```
--bg: 0 0% 4%;           // Deep dark background
--surface: 0 0% 8%;      // Slightly lighter surface
--text: 0 0% 96%;        // Near-white text
--muted: 0 0% 53%;       // Medium gray
--stroke: 0 0% 12%;      // Border color
--accent: 0 0% 96%;      // Accent color
```

### Accent Gradient
```
linear-gradient(90deg, #89AACC 0%, #4E85BF 100%)
```
Used on logo rings, hover borders, progress bars.

### Fonts
- **Display:** Instrument Serif (italic for emphasis)
- **Body:** Inter (300-700 weights)

## 🚀 Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

```bash
cd portfolio
npm install
npm run dev
```

Your portfolio opens at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

## 📁 Component Structure

```
src/
├── components/
│   ├── LoadingScreen.tsx     # 2.7s counter + rotating words
│   ├── Navbar.tsx            # Fixed navigation pill
│   ├── Hero.tsx              # Full-viewport hero with video
│   ├── HLSVideo.tsx          # HLS.js video player
│   ├── Works.tsx             # Bento grid projects
│   ├── Journal.tsx           # Blog entries
│   ├── Stats.tsx             # Statistics section
│   └── Contact.tsx           # Footer with marquee
├── styles/
│   ├── fonts.css             # Google Fonts imports
│   └── index.css             # Global styles & animations
├── App.tsx                   # Main layout
├── main.tsx                  # Entry point
└── vite-env.d.ts            # TypeScript declarations
```

## 🎬 Animations

### GSAP Animations
- **Hero name reveal:** opacity 0→1, y 50→0, duration 1.2s
- **Marquee:** xPercent -50, duration 40s, infinite loop
- **Logo rotation:** Continuous 360°, duration 20s

### Framer Motion
- **Loading screen words:** Scale up/down, opacity 0→1
- **Nav items:** Scale 1.05 on hover
- **Project cards:** Scale 1.02, opacity transitions
- **Button hovers:** Scale 1.05, gradient border reveal

### CSS Animations
- **Scroll indicator:** translateY -100% → 200%, 1.5s
- **Pulsing dot:** animate-pulse (Tailwind)

## 🎥 Video Background

- **Source:** HLS stream from Mux
- **URL:** `https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8`
- **Format:** HLS (adaptive bitrate streaming)
- **Fallback:** Native Safari HLS support
- **Used in:** Hero section, Contact footer (flipped)

## 📦 Dependencies

### Core
- **react** 18.2.0 - UI framework
- **react-dom** 18.2.0 - React DOM
- **vite** 5.0.0 - Build tool
- **typescript** 5.3.0 - Type safety

### Animation & Motion
- **gsap** 3.12.2 - Professional animations (marquee, reveals)
- **framer-motion** 10.16.0 - React animation library

### Media
- **hls.js** 1.4.12 - HLS video streaming

### Styling
- **tailwindcss** 3.3.5 - Utility CSS
- **tailwindcss-animate** 1.0.7 - Animation utilities
- **postcss** 8.4.31 - CSS processing
- **autoprefixer** 10.4.16 - CSS vendor prefixes

## 🎨 Customization

### Change Your Information

**Hero Section** - `src/components/Hero.tsx`
```typescript
<h1>Your Name</h1>
<p>Your role/intro</p>
```

**Projects** - `src/components/Works.tsx`
```typescript
const projects = [
  { title: 'Your Project', color: 'from-blue-500' },
  // ...
];
```

**Journal** - `src/components/Journal.tsx`
```typescript
const journalEntries = [
  { title: 'Your Article', readTime: '5 min', date: 'Apr 2026' },
  // ...
];
```

### Change Colors

Edit `src/styles/index.css`:
```css
:root {
  --bg: 0 0% 4%;              /* Change background */
  --surface: 0 0% 8%;         /* Change surface */
  --text: 0 0% 96%;           /* Change text */
  --muted: 0 0% 53%;          /* Change muted text */
  --stroke: 0 0% 12%;         /* Change borders */
  --accent: 0 0% 96%;         /* Change accent */
}
```

### Change Video

`src/components/HLSVideo.tsx` accepts `src` prop.

Update in `src/components/Hero.tsx` and `src/components/Contact.tsx`:
```typescript
<HLSVideo src="YOUR_HLS_URL" />
```

## 🚀 Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Go to vercel.com
3. Import repository
4. Deploy automatically

### Netlify
```bash
npm run build
# Drag dist/ to Netlify
```

### GitHub Pages
```bash
npm run build
# Upload dist/ to gh-pages branch
```

## 📱 Responsive Design

- **Mobile:** Optimized for 320px+
- **Tablet:** Adjusted layout for 768px+
- **Desktop:** Full features for 1024px+
- **Ultra-wide:** Optimized for 1536px+

## ⚡ Performance

- **GPU-accelerated animations**
- **HLS adaptive bitrate streaming**
- **Lazy loading with Intersection Observer**
- **Optimized images with Tailwind**
- **Production bundle:** ~80KB gzipped (excluding video)

## 🔍 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest) - Native HLS support
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🐛 Troubleshooting

### Video Not Playing
- Check HLS URL is accessible
- Test in different browser
- Check browser console for CORS errors

### Animations Stuttering
- Close background apps
- Check GPU acceleration is enabled
- Try different browser

### Build Fails
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

## 📚 Resources

- [React Docs](https://react.dev)
- [Vite Docs](https://vitejs.dev)
- [GSAP Docs](https://gsap.com/docs)
- [Framer Motion Docs](https://www.framer.com/motion)
- [HLS.js Docs](https://github.com/video-dev/hls.js)
- [Tailwind CSS Docs](https://tailwindcss.com)

## 📄 File Sizes

| File | Size |
|------|------|
| React + dependencies | ~30KB |
| GSAP + Framer Motion | ~25KB |
| HLS.js | ~15KB |
| Tailwind CSS | ~10KB |
| **Total (gzipped)** | **~80KB** |

## ✉️ Contact

- **Email:** dilpreetrajput992@gmail.com
- **Phone:** 07741049890
- **LinkedIn:** linkedin.com/in/dilpreet-rajput-7a1350196
- **GitHub:** github.com/dilpreetrajput

---

**Built with** React 18 • Vite 5 • GSAP • Framer Motion • HLS.js • TypeScript • Tailwind CSS

**Last Updated:** April 2026

**Status:** ✅ Production Ready
