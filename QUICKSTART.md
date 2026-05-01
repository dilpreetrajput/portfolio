# 🚀 Quick Start Guide - Dilpreet Singh Portfolio

## ⚡ Setup (2 minutes)

1. **Open terminal in the project folder**
   ```bash
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser** to `http://localhost:5173`

You'll see your portfolio website with cinematic hero, projects, skills, and more!

---

## 🎨 What You're Looking At

### 1️⃣ Hero Section
- **Cinematic fullscreen hero** with looping video background
- **Your name & title** with animated intro text
- **Smooth fade-in/fade-out** video transitions
- **Call-to-action button** to scroll to projects

### 2️⃣ Projects Showcase
- **3 featured projects** with descriptions and outcomes
- **Skills tags** for each project
- **Color-coded cards** for visual hierarchy
- **Smooth animations** on scroll

### 3️⃣ Skills Section
- **6 skill categories:**
  - Backend & Databases
  - Frontend & UI
  - DevOps & Deployment
  - Security & Networking
  - Data & Analytics
  - Tools & Methodologies
- **Soft skills** highlight (Teamwork, Communication, etc.)

### 4️⃣ Experience Timeline
- **Work experience** (Security Officer, Event Management)
- **Volunteer work** (Community Support)
- **Education** (Brunel University)
- **Interactive timeline** with visual markers

### 5️⃣ Contact Section
- **Direct links** to email, phone, LinkedIn, GitHub
- **Fun facts** about you
- **Responsive contact cards**

---

## 📝 Customize Your Portfolio

### 1. Update Your Name & Title
**File:** `src/components/Hero.tsx`
```typescript
// Change from:
<h1>Dilpreet<br /><span>Singh</span></h1>

// To:
<h1>Your Name<br /><span>Last Name</span></h1>
```

### 2. Update Your Projects
**File:** `src/components/Projects.tsx`

Replace project titles, roles, descriptions, and outcomes with your own projects.

### 3. Update Your Skills
**File:** `src/components/Skills.tsx`

Modify skill categories and add/remove skills that match your expertise.

### 4. Update Your Experience
**File:** `src/components/Experience.tsx`

Add your work history, volunteer work, and education.

### 5. Update Contact Info
**File:** `src/components/Contact.tsx`

Replace:
- Email: `dilpreetrajput992@gmail.com`
- Phone: `07741049890`
- LinkedIn & GitHub URLs
- Fun facts about you

### 6. Change Video Background
**File:** `src/App.tsx`
```typescript
const videoUrl = 'YOUR_VIDEO_URL_HERE';
```

### 7. Customize Colors
**File:** `tailwind.config.js`
```javascript
colors: {
  background: '#FFFFFF',  // Page background
  foreground: '#000000',  // Main text
  muted: '#6F6F6F',       // Secondary text
}
```

---

## 📚 Full Documentation Files

- **SETUP.md** - Step-by-step setup instructions
- **PORTFOLIO_README.md** - Complete portfolio features
- **DEPLOYMENT_GUIDE.md** - How to publish online
- **README.md** - Technical documentation

---

## 🚀 Deploy to the Internet

### Super Simple: Vercel (5 minutes)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Select your portfolio repo
5. Click "Deploy"
6. Your portfolio is live! 🎉

**Your URL:** `yourname.vercel.app`

### Other Options:
- **Netlify** - Drag & drop `dist/` folder
- **GitHub Pages** - Free hosting on GitHub
- **AWS, Bluehost, etc.** - Traditional hosting

See **DEPLOYMENT_GUIDE.md** for all options!

---

## ✅ Pre-Deployment Checklist

Before going live:

- [ ] Update your name and title
- [ ] Add your 3 best projects
- [ ] Update skills list
- [ ] Update work experience
- [ ] Update education
- [ ] Update contact info
- [ ] Change video URL (or keep default)
- [ ] Test locally: `npm run dev`
- [ ] Build: `npm run build`
- [ ] Preview: `npm run preview`

---

## 🎯 Next Steps

1. **Customize your info** (10 minutes)
2. **Test locally** (`npm run dev`)
3. **Build for production** (`npm run build`)
4. **Deploy** (5 minutes with Vercel)
5. **Get custom domain** (~$12/year)

---

## 🆘 Troubleshooting

### Changes not showing?
- Clear browser cache (Ctrl+Shift+Delete)
- Hard refresh (Ctrl+F5)
- Restart dev server (Ctrl+C, then `npm run dev`)

### Video not playing?
- Check URL is correct and accessible
- Video should be MP4 format
- Check browser console for errors

### Port 5173 in use?
Edit `vite.config.ts` and change port to 3000, 5174, etc.

---

## 📞 Your Contact Info
- **Email:** dilpreetrajput992@gmail.com
- **Phone:** 07741049890
- **LinkedIn:** [linkedin.com/in/dilpreet-rajput-7a1350196](https://www.linkedin.com/in/dilpreet-rajput-7a1350196)
- **GitHub:** [github.com/dilpreetrajput](https://github.com/dilpreetrajput)

---

## 📚 Resources

- [React Docs](https://react.dev)
- [Vite Docs](https://vitejs.dev)
- [Tailwind Docs](https://tailwindcss.com)
- [Three.js Docs](https://threejs.org/docs/)

---

## 🎉 You're All Set!

Your portfolio is ready to customize and deploy!

**Start here:**
```bash
npm run dev
```

Then edit the files and watch changes instantly!

Good luck! 🚀
