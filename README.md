# Cinematic Hero Section - Aethera

A fullscreen, responsive hero section built with React, Vite, TypeScript, and Tailwind CSS featuring:

- **Looping Video Background** with custom fade-in/fade-out animations
- **Responsive Navigation Bar** with logo and menu items
- **Animated Hero Section** with smooth fade-rise animations
- **Professional Typography** using Instrument Serif and Inter fonts
- **Modern Design** with gradient overlays and smooth transitions

## Project Structure

```
├── src/
│   ├── components/
│   │   ├── Navigation.tsx       # Navigation bar with logo and menu
│   │   ├── Hero.tsx             # Hero section with headline and CTA
│   │   └── VideoBackground.tsx  # Video background with fade logic
│   ├── styles/
│   │   ├── fonts.css            # Font imports (Instrument Serif, Inter)
│   │   └── index.css            # Global styles and animations
│   ├── App.tsx                  # Main app component
│   ├── main.tsx                 # React DOM entry point
│   └── vite-env.d.ts           # Vite type declarations
├── index.html                   # HTML template
├── package.json                 # Dependencies and scripts
├── vite.config.ts              # Vite configuration
├── tsconfig.json               # TypeScript configuration
├── tailwind.config.js          # Tailwind CSS configuration
└── postcss.config.js           # PostCSS configuration

```

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

This will open the project at `http://localhost:5173`

### 3. Build for Production

```bash
npm run build
```

The optimized build will be in the `dist/` directory.

### 4. Preview Production Build

```bash
npm run preview
```

## Features

### Video Background
- Custom fade-in (0.5s) and fade-out (0.5s) animations
- Looping with 100ms buffer between loops
- Positioned at `top: 300px` with gradient overlay
- Uses `requestAnimationFrame` for smooth opacity transitions

### Navigation
- Fixed, semi-transparent navigation bar
- Logo: "Aethera®" in Instrument Serif
- Menu items with hover transitions
- "Begin Journey" CTA button with scale hover effect

### Hero Section
- Responsive typography (5xl to 8xl)
- Animated headline with staggered fade-rise effects
- Italicized muted text for visual hierarchy
- Animated description and CTA button
- Centered, flexible layout

### Animations
- `animate-fade-rise`: 0.8s opacity and translateY animation
- `animate-fade-rise-delay`: Same with 0.2s delay
- `animate-fade-rise-delay-2`: Same with 0.4s delay

### Color Scheme
- Background: #FFFFFF (white)
- Foreground: #000000 (black)
- Muted: #6F6F6F (gray)
- Button text: #FFFFFF (white)

## Fonts

Both fonts are imported from Google Fonts:
- **Instrument Serif** - Display text (headings, logo)
- **Inter** - Body text (navigation, descriptions)

## Responsive Design

The design is fully responsive:
- Mobile: Optimized for small screens
- Tablet: Adjusted typography and spacing
- Desktop: Full-featured layout with all elements visible

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Customization

### Video URL
Edit the video URL in `src/App.tsx`:
```typescript
const videoUrl = 'YOUR_VIDEO_URL_HERE';
```

### Colors
Modify the color values in:
- `tailwind.config.js` - Tailwind color definitions
- `src/styles/index.css` - CSS custom properties

### Typography
Adjust font sizes, weights, and spacing in:
- `tailwind.config.js` - Font family definitions
- Component files - Individual element styling

### Animations
Customize animation timing in:
- `tailwind.config.js` - Animation keyframes and durations
- Component files - Inline style overrides

## Performance Notes

- Video is muted and automatically plays
- Gradient overlays prevent video brightness from overwhelming the page
- Fade transitions are GPU-accelerated
- React strict mode enabled for development checks

## License

This project is part of the Aethera portfolio.

---

**Built with** React 18 • Vite 5 • TypeScript • Tailwind CSS 3
