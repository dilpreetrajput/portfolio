# Migration Guide: Light → Dark Portfolio

Your portfolio has been completely redesigned with a stunning dark theme, advanced animations, and modern streaming video. Here's what changed and how to use it.

## 🎨 What's New

### Design Changes
| Feature | Before | After |
|---------|--------|-------|
| **Theme** | Light (white/black) | Dark (deep navy/light gray) |
| **Hero** | Static video | HLS streaming video |
| **Animations** | Basic Tailwind | GSAP + Framer Motion |
| **Colors** | Basic palette | Sophisticated HSL system |
| **Loading** | None | 2.7s animated counter |
| **Navigation** | Fixed bar | Floating pill |
| **Projects** | Grid cards | Bento layout |
| **Footer** | Simple | GSAP marquee + video |

### New Components
✅ **LoadingScreen** - 000→100 counter with rotating words
✅ **HLSVideo** - Professional video streaming with fallbacks
✅ **Navbar** - Floating navigation with gradient effects
✅ **Works** - Bento grid with hover overlays
✅ **Journal** - Blog entries with metadata
✅ **Stats** - Achievement statistics
✅ **Contact** - Footer with marquee animation

### Removed Components
❌ ThreeDCard (Three.js - replaced with HLS video)
❌ Skills (consolidated into hero)
❌ Experience (consolidated into resume)
❌ Old Navigation

## 🚀 Installation

### 1. Clear Old Dependencies
```bash
rm -rf node_modules
rm package-lock.json
```

### 2. Install New Dependencies
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```

## 🎯 Key Changes to Understand

### 1. Loading Screen
The portfolio now starts with a 2.7-second loading animation:
- Counter counts from 000 to 100
- Words rotate: "Design", "Create", "Inspire"
- Progress bar fills with accent gradient
- Automatically transitions to main content

This is **not optional** - it's part of the design experience.

### 2. Color System Changed
**Before:**
```css
--background: #FFFFFF;
--foreground: #000000;
--muted: #6F6F6F;
```

**After:**
```css
--bg: 0 0% 4%;           // HSL format
--surface: 0 0% 8%;
--text: 0 0% 96%;
--muted: 0 0% 53%;
--stroke: 0 0% 12%;
```

All colors are now **HSL custom properties** used with Tailwind.

### 3. Video Streaming
The portfolio now uses **HLS streaming** instead of static video files:
- More efficient bandwidth usage
- Adaptive quality based on connection
- Better performance on mobile
- Professional-grade video delivery

### 4. Animations
**Old approach:** Basic Tailwind CSS animations
**New approach:** 
- GSAP for complex sequences (marquee, reveals)
- Framer Motion for React component animations
- Custom CSS keyframes for scroll effects

## 📝 How to Customize

### Update Your Information

#### 1. Hero Section
File: `src/components/Hero.tsx`
```typescript
<h1>Your Name Here</h1>
// Role words update here
const roles = ['Your', 'Roles', 'Here'];
// Description update here
```

#### 2. Projects (Works)
File: `src/components/Works.tsx`
```typescript
const projects = [
  {
    id: 1,
    title: 'Your Project Title',
    color: 'from-blue-500 to-blue-600', // Gradient color
    colSpan: 'md:col-span-7', // Layout span
  },
  // ...
];
```

#### 3. Journal Entries
File: `src/components/Journal.tsx`
```typescript
const journalEntries = [
  {
    id: 1,
    title: 'Your Article Title',
    image: 'image-url',
    readTime: '5 min',
    date: 'Apr 2026',
  },
  // ...
];
```

#### 4. Stats
File: `src/components/Stats.tsx`
```typescript
const stats = [
  { number: '20+', label: 'Your Stat 1' },
  { number: '95+', label: 'Your Stat 2' },
  { number: '200%', label: 'Your Stat 3' },
];
```

#### 5. Contact Information
File: `src/components/Contact.tsx`
```typescript
<motion.a href="mailto:your-email@example.com">
  Get in touch
</motion.a>
```

### Change Colors

Edit `src/styles/index.css`:
```css
:root {
  --bg: 0 0% 4%;        /* Darker = higher %, Lighter = lower % */
  --surface: 0 0% 8%;   /* Usually 4-5% higher than --bg */
  --text: 0 0% 96%;     /* Keep light for text */
  --muted: 0 0% 53%;    /* Mid-tone gray */
  --stroke: 0 0% 12%;   /* Borders, usually between --bg and --surface */
  --accent: 0 0% 96%;   /* Same as --text usually */
}
```

**HSL Format Explanation:**
- `H` (Hue): 0-360° (0° = red, 120° = green, 240° = blue)
- `S` (Saturation): 0-100% (0% = gray, 100% = full color)
- `L` (Lightness): 0-100% (0% = black, 50% = normal, 100% = white)

Example: `0 0% 4%` = No color (neutral), No saturation (gray), 4% lightness (very dark)

### Change Accent Gradient

Edit `src/styles/index.css`:
```css
.accent-gradient {
  background: linear-gradient(90deg, #YOUR-COLOR-1 0%, #YOUR-COLOR-2 100%);
}
```

Current: `#89AACC` (light blue) to `#4E85BF` (dark blue)

### Change Video URL

Both Hero and Contact use HLS video. Update in:

**Hero:** `src/components/Hero.tsx`
```typescript
<HLSVideo src="YOUR_HLS_URL_HERE" />
```

**Contact:** `src/components/Contact.tsx`
```typescript
<HLSVideo src="YOUR_HLS_URL_HERE" />
```

**Required:** URL must be HLS stream (.m3u8) with CORS headers enabled.

## ⚡ Performance Tips

### 1. Video Optimization
- Use professional HLS hosting (Mux, Bunny CDN, AWS MediaPackage)
- Encode videos in multiple bitrates (1080p, 720p, 480p)
- Keep video duration under 30 seconds

### 2. Image Optimization
- Use WebP format where possible
- Compress JPEG images (80% quality)
- Use responsive images for different screen sizes

### 3. Animation Performance
- GSAP animations are GPU-accelerated
- Framer Motion uses transforms (best for performance)
- Avoid animating large backgrounds

## 🆘 Troubleshooting

### Video Not Playing
```
❌ Problem: "HLS stream not loading"
✅ Solution:
1. Check URL is correct
2. Ensure .m3u8 file is accessible
3. Check CORS headers allow your domain
4. Test in different browser
5. Check browser console (F12) for errors
```

### Animations Stuttering
```
❌ Problem: "Animations are laggy"
✅ Solution:
1. Close background applications
2. Disable browser extensions
3. Check GPU acceleration is enabled
4. Reduce animation intensity
5. Try different browser
```

### Build Error
```bash
❌ npm run build fails
✅ Solution:
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Old Portfolio Files
Your old portfolio components still exist but aren't used:
- `Navigation.tsx` → Replaced by `Navbar.tsx`
- `VideoBackground.tsx` → Replaced by `HLSVideo.tsx`
- `Projects.tsx`, `Skills.tsx`, `Experience.tsx` → Replaced by consolidated sections

You can delete these files to clean up, or keep them for reference.

## 📊 File Changes Summary

### New Files Created
✅ LoadingScreen.tsx
✅ HLSVideo.tsx
✅ Navbar.tsx (new Hero.tsx (updated)
✅ Works.tsx
✅ Journal.tsx
✅ Stats.tsx
✅ Contact.tsx (updated)
✅ DARK_PORTFOLIO_README.md
✅ MIGRATION_GUIDE.md

### Updated Files
📝 package.json (new dependencies)
📝 tailwind.config.js (new colors/animations)
📝 src/styles/index.css (new design system)
📝 index.html (new title/meta)
📝 App.tsx (new layout)

### Removed from Use
❌ Navigation.tsx
❌ VideoBackground.tsx
❌ Projects.tsx
❌ Skills.tsx
❌ Experience.tsx
❌ ThreeDCard.tsx

## ✅ Checklist Before Launch

- [ ] Install new dependencies: `npm install`
- [ ] Test locally: `npm run dev`
- [ ] Update hero name/title
- [ ] Update project titles and descriptions
- [ ] Add your real project images
- [ ] Update journal entries with your blog posts
- [ ] Update stats to your real numbers
- [ ] Change colors to match your brand
- [ ] Test on mobile (responsive)
- [ ] Build for production: `npm run build`
- [ ] Deploy to hosting (Vercel, Netlify, etc.)
- [ ] Test live site on different browsers
- [ ] Set up custom domain (optional)

## 🚀 Next Steps

1. **Run locally:** `npm run dev`
2. **Customize content:** Update all sections with your info
3. **Test thoroughly:** Check all animations and responsive design
4. **Build:** `npm run build`
5. **Deploy:** Use DEPLOYMENT_GUIDE.md
6. **Monitor:** Check analytics and performance

## 📞 Need Help?

- Check **DARK_PORTFOLIO_README.md** for detailed feature docs
- Check **DEPLOYMENT_GUIDE.md** for hosting options
- Check **SETUP.md** for installation help
- Check browser console (F12) for error messages

---

## 🎉 You're Ready!

Your new dark portfolio is production-ready. It's significantly more impressive than the previous version with:

✨ Professional loading animation
✨ Advanced motion graphics
✨ HLS video streaming
✨ Modern design system
✨ Sophisticated color palette
✨ Smooth scroll experiences

Good luck with your new portfolio! 🚀
