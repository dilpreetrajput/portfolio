# Dilpreet Singh - Portfolio Website

A modern, interactive 3D portfolio website showcasing projects, skills, and experience. Built with React, Three.js, and Tailwind CSS.

## 🌟 Features

### 1. Cinematic Hero Section
- Fullscreen responsive hero with looping video background
- Custom fade-in/fade-out animations
- Gradient overlays for visual hierarchy
- Smooth navigation bar with scroll links

### 2. Projects Showcase
- **3 featured technical projects:**
  - SDG Collaboration Platform (React, Frontend Leadership)
  - Digital Menu System (Java, JavaFX)
  - TaskFlow - Secure Task Manager (Full-Stack Python/Flask)
- Project cards with skills, outcomes, and descriptions
- Color-coded by project category

### 3. Skills Section
- **6 skill categories:**
  - Backend & Databases (Python, Java, SQL)
  - Frontend & UI (React, CSS, Bootstrap)
  - DevOps & Deployment (Docker, CI/CD)
  - Security & Networking (JWT, Encryption, Wireshark)
  - Data & Analytics (Pandas, Plotly, Dash)
  - Tools & Methodologies (Git, Agile, BPMN)
- Soft skills highlight (Teamwork, Communication, Leadership)

### 4. Experience & Education Timeline
- Work experience (Security Officer, Event Management)
- Volunteer work (Community Support at Gurdwara)
- Education (BSc Computer Science at Brunel University)
- Interactive timeline with color-coded categories

### 5. Contact Section
- Email, phone, LinkedIn, GitHub links
- Fun facts about the developer
- Responsive contact cards

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm

### Installation & Setup

1. **Navigate to project folder:**
   ```bash
   cd portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   - The dev server will automatically open at `http://localhost:5173`
   - Hot reload enabled - changes save instantly

### Production Build

```bash
npm run build
```

This creates an optimized `dist/` folder ready for deployment.

**Preview production build:**
```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Navigation.tsx          # Fixed header with smooth scroll links
│   ├── Hero.tsx                # Hero section with personal intro
│   ├── VideoBackground.tsx     # Looping video with fade logic
│   ├── ThreeDCard.tsx          # 3D rotating card (Three.js)
│   ├── Projects.tsx            # Project showcase cards
│   ├── Skills.tsx              # Skills grid and categories
│   ├── Experience.tsx          # Timeline of work/education
│   └── Contact.tsx             # Contact info and links
├── styles/
│   ├── fonts.css               # Google Fonts (Instrument Serif, Inter)
│   └── index.css               # Global styles and animations
├── App.tsx                     # Main app component
├── main.tsx                    # React entry point
└── vite-env.d.ts              # TypeScript declarations

Configuration Files:
├── vite.config.ts             # Vite build config
├── tsconfig.json              # TypeScript config
├── tailwind.config.js         # Tailwind CSS theme
├── postcss.config.js          # PostCSS setup
├── package.json               # Dependencies
└── index.html                 # HTML template
```

## 🎨 Design System

### Colors
- **Background:** #FFFFFF (white)
- **Foreground:** #000000 (black)
- **Muted:** #6F6F6F (gray)
- **Accent Colors:**
  - Projects: Indigo (#4F46E5), Cyan (#06B6D4), Pink (#EC4899)
  - Timeline: Cyan (work), Indigo (education), Pink (volunteer)

### Typography
- **Display:** Instrument Serif (headings, logo)
- **Body:** Inter (navigation, descriptions)

### Animations
- `animate-fade-rise`: 0.8s opacity + translate animation
- `animate-fade-rise-delay`: +0.2s delay
- `animate-fade-rise-delay-2`: +0.4s delay
- Video fade: Custom requestAnimationFrame loop

## 🔧 Customization

### Change Your Information

Edit `src/components/Hero.tsx`:
```typescript
<h1>Your Name</h1>
<p>Your professional description</p>
```

Edit `src/components/Contact.tsx` to update:
- Email address
- Phone number
- Social media links
- Fun facts about you

### Update Projects

Edit `src/components/Projects.tsx`:
```typescript
const projects: ProjectCardProps[] = [
  {
    title: 'Your Project',
    role: 'Your Role',
    duration: 'Duration',
    description: 'Description',
    skills: ['Skill1', 'Skill2'],
    outcome: 'Project outcome',
    color: '#color',
  },
];
```

### Change Video Background

Edit `src/App.tsx`:
```typescript
const videoUrl = 'YOUR_VIDEO_URL_HERE';
```

**Video Requirements:**
- Format: MP4 preferred
- Aspect ratio: 16:9 or similar
- Duration: 10-30 seconds recommended
- Must be accessible (CORS enabled)

### Customize Colors

Edit `tailwind.config.js`:
```javascript
colors: {
  background: '#FFFFFF',
  foreground: '#000000',
  muted: '#6F6F6F',
}
```

Edit individual component colors in the `color` props on project/skill cards.

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import repository
4. Vercel auto-detects Vite config
5. Deploy with one click

### Deploy to Netlify

1. Build the project: `npm run build`
2. Upload `dist/` folder to Netlify
3. Or connect GitHub for automatic deploys

### Deploy to Any Static Host

1. Build: `npm run build`
2. Upload `dist/` folder to your hosting
3. Works with: GitHub Pages, AWS S3, Cloudflare Pages, etc.

## 📊 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🚀 Performance

- GPU-accelerated animations
- Lazy video loading
- Optimized Three.js rendering
- Responsive images
- Production builds minified and optimized
- Bundle size: ~150KB gzipped

## 📝 Adding More Sections

To add new sections (Blog, Gallery, etc.):

1. Create new component in `src/components/YourSection.tsx`
2. Import in `src/App.tsx`
3. Add to layout:
   ```typescript
   <YourSection />
   ```

Example template:
```typescript
export const YourSection: React.FC = () => {
  return (
    <section className="relative z-10 py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-6xl font-serif text-foreground mb-4">
          Section Title
        </h2>
        {/* Your content */}
      </div>
    </section>
  );
};
```

## 🔒 Security

- No sensitive data stored client-side
- External links open in new tabs with `rel="noopener noreferrer"`
- Form validation ready (if you add contact form)

## 📱 Responsive Design

- Mobile: Optimized for small screens (320px+)
- Tablet: Medium screen adjustments (768px+)
- Desktop: Full features (1024px+)
- Ultra-wide: Optimized layout (1536px+)

## 🐛 Troubleshooting

### Video not playing?
- Check video URL is correct and accessible
- Ensure video has CORS headers enabled
- Try video in different format (MP4, WebM)

### Three.js not rendering?
- Check browser console for errors
- Ensure WebGL is supported
- Try different browser

### Port 5173 in use?
Edit `vite.config.ts`:
```typescript
server: {
  port: 3000, // Change to different port
}
```

### Animations not working?
- Clear browser cache
- Check CSS is compiled (check Network tab)
- Ensure Tailwind CSS is loaded

## 📚 Resources

- [React Documentation](https://react.dev)
- [Three.js Documentation](https://threejs.org/docs/)
- [Vite Documentation](https://vitejs.dev/)
- [Tailwind CSS Docs](https://tailwindcss.com/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 📄 License

This portfolio is personal work. Feel free to use as inspiration for your own portfolio!

## ✉️ Contact

For questions about the portfolio website, reach out:
- 📧 Email: dilpreetrajput992@gmail.com
- 💼 LinkedIn: [linkedin.com/in/dilpreet-rajput-7a1350196](https://www.linkedin.com/in/dilpreet-rajput-7a1350196)
- 💻 GitHub: [github.com/dilpreetrajput](https://github.com/dilpreetrajput)

---

**Built with** React 18 • Vite 5 • Three.js • TypeScript • Tailwind CSS 3

**Last Updated:** April 2026
