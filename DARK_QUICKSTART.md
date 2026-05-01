# 🚀 Dark Portfolio - Quick Start

Your brand new dark portfolio is ready to run. Here's the fastest way to get started.

## ⚡ 3-Minute Setup

### Step 1: Install
```bash
npm install
```

### Step 2: Run
```bash
npm run dev
```

### Step 3: View
Open browser to `http://localhost:5173`

**That's it!** You'll see:
- 2.7s loading animation with counter
- Cinematic hero with HLS video
- Floating navigation
- Project grid
- Blog entries
- Stats
- Contact section

## 🎨 What You're Seeing

### Loading Screen (2.7 seconds)
- Counter: 000 → 100
- Words: Design, Create, Inspire (rotating)
- Progress bar with blue gradient
- Smooth fade to main portfolio

### Hero Section
- Your name (currently "Dilpreet")
- Rotating roles every 2 seconds
- Full-screen HLS video background
- Scroll indicator at bottom

### Navigation (Floating Pill)
- Logo with rotating gradient border
- Home, Work, Resume links
- "Say hi" button
- Sticks when scrolled past hero

### Featured Works
- 4 project cards in bento layout
- Gradient backgrounds
- Hover overlay with title
- Responsive grid

### Journal
- 4 blog entries
- Read time + date
- Hover animations
- "View all" button

### Stats
- 20+ Years
- 95+ Projects
- 200% Satisfied Clients

### Contact Footer
- Marquee text: "BUILDING THE FUTURE •"
- Green pulsing availability dot
- Social links
- Email CTA button

## 📝 Quick Customizations

### 1. Your Name
File: `src/components/Hero.tsx`, Line 36
```typescript
<h1>Your Name</h1>
```

### 2. Your Roles
File: `src/components/Hero.tsx`, Line 4
```typescript
const roles = ['Your', 'Roles', 'Here'];
```

### 3. Your Bio
File: `src/components/Hero.tsx`, Line 54
```typescript
<motion.p>Your description here</motion.p>
```

### 4. Project Titles
File: `src/components/Works.tsx`, Line 7-20
```typescript
const projects = [
  { title: 'Your Project 1', ... },
  { title: 'Your Project 2', ... },
];
```

### 5. Blog Posts
File: `src/components/Journal.tsx`, Line 6-27
```typescript
const journalEntries = [
  { title: 'Your Article', ... },
];
```

### 6. Email Link
File: `src/components/Contact.tsx`, Line 60
```typescript
href="mailto:your-email@example.com"
```

### 7. Brand Colors
File: `src/styles/index.css`, Line 5-11
```css
:root {
  --bg: 0 0% 4%;        /* Background darkness */
  --surface: 0 0% 8%;   /* Card/surface color */
  --text: 0 0% 96%;     /* Text color */
  --muted: 0 0% 53%;    /* Secondary text */
  --stroke: 0 0% 12%;   /* Borders */
}
```

## 🎥 Change Video

Edit both `src/components/Hero.tsx` and `src/components/Contact.tsx`:

Change:
```typescript
src="https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8"
```

To your HLS URL (.m3u8 format)

## 🎬 Animations You'll See

- **Name reveals** on scroll (GSAP)
- **Logo rotates** continuously
- **Words fade** in/out as you scroll
- **Cards scale** on hover
- **Marquee text flows** in footer
- **Pulsing indicator** shows availability
- **Progress bar** animates on scroll

All animations are GPU-accelerated for smooth 60fps performance.

## 📱 Test Responsive Design

The portfolio is fully responsive:
- Mobile: 320px+
- Tablet: 768px+
- Desktop: 1024px+

Test by:
1. Resize browser window
2. Open DevTools (F12)
3. Click device toolbar
4. Select different devices

## ✅ Pre-Deployment Checklist

Before launching:
- [ ] Updated your name
- [ ] Updated your roles
- [ ] Updated your bio/description
- [ ] Updated project titles
- [ ] Updated blog entries
- [ ] Updated email link
- [ ] Changed colors to your brand
- [ ] Tested on mobile
- [ ] Tested on different browsers
- [ ] Ran `npm run build` successfully

## 🚀 Deploy

When ready to launch:

```bash
# Build optimized version
npm run build

# Test production build locally
npm run preview
```

Then deploy `dist/` folder to:
- **Vercel** (easiest - auto-deploys from GitHub)
- **Netlify** (drag & drop dist/ folder)
- **GitHub Pages** (free hosting)
- **Any static host** (AWS S3, Cloudflare, etc.)

See `DEPLOYMENT_GUIDE.md` for detailed instructions.

## 🆘 Quick Fixes

### Video Not Playing
1. Check URL is correct
2. Test URL in browser directly
3. Try different browser
4. Check console (F12) for errors

### Changes Not Showing
1. Save file
2. Hot reload happens automatically
3. Hard refresh browser (Ctrl+Shift+R)

### Build Error
```bash
rm -rf node_modules
npm install
npm run build
```

### Port Already in Use
Edit `vite.config.ts`:
```typescript
server: {
  port: 3000,  // Change to different port
}
```

## 📚 Full Documentation

For more details, see:
- **DARK_PORTFOLIO_README.md** - Complete feature guide
- **MIGRATION_GUIDE.md** - Transitioning from old portfolio
- **DEPLOYMENT_GUIDE.md** - How to launch online
- **README.md** - Technical documentation

## 🎯 You're All Set!

Your dark portfolio is:
✅ **Complete** - All sections built
✅ **Responsive** - Works on all devices
✅ **Animated** - Professional motion graphics
✅ **Ready** - Production-ready code

### Next Steps:
1. Customize your content
2. Test locally
3. Deploy online
4. Get custom domain

That's it! Good luck! 🚀
