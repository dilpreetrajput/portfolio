# ⚡ Quick Setup - Get Running in 2 Minutes

## Before You Start
Make sure you have [Node.js](https://nodejs.org/) installed (version 16 or higher)

Check: Open terminal and run:
```bash
node --version
npm --version
```

---

## 3-Step Setup

### Step 1: Install Dependencies
```bash
npm install
```
This downloads all the libraries your portfolio needs (React, Three.js, Tailwind, etc.)

**Time: 1-2 minutes** (depends on internet speed)

### Step 2: Start Development Server
```bash
npm run dev
```

Your browser will automatically open to `http://localhost:5173`

**Time: 10 seconds**

### Step 3: Start Building!
You can now:
- Edit files and see changes instantly (hot reload)
- Update your information
- Customize colors and fonts
- Test everything locally

---

## 📝 What to Edit First

1. **Your Name & Title**
   - File: `src/components/Hero.tsx`
   - Change: "Dilpreet Singh" to your name
   - Change: "Full-Stack Developer" to your title

2. **Your Projects**
   - File: `src/components/Projects.tsx`
   - Update project names, roles, descriptions
   - Change colors to your preference

3. **Your Skills**
   - File: `src/components/Skills.tsx`
   - Update skill categories and skills list
   - Add or remove skills

4. **Your Experience**
   - File: `src/components/Experience.tsx`
   - Update work history and education
   - Add your roles and achievements

5. **Your Contact Info**
   - File: `src/components/Contact.tsx`
   - Update email, phone, LinkedIn, GitHub
   - Add your social links

---

## 🎨 Quick Customizations

### Change Video Background
Edit `src/App.tsx`:
```typescript
const videoUrl = 'YOUR_VIDEO_URL';
```

### Change Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  background: '#FFFFFF',  // Change white
  foreground: '#000000',  // Change black
  muted: '#6F6F6F',       // Change gray
}
```

### Change Fonts
Google Fonts are imported in `src/styles/fonts.css`

---

## 🚀 Ready to Deploy?

When you're happy with your portfolio:

### Build for Production
```bash
npm run build
```

This creates a `dist/` folder with your optimized website ready to upload anywhere!

### Test Production Build
```bash
npm run preview
```

This shows you exactly how it will look when deployed.

---

## 📚 Learn More

- **Main README:** Full feature documentation
- **Portfolio README:** Portfolio-specific details
- **Deployment Guide:** How to put it on the internet

---

## ✅ You're All Set!

Your portfolio is now running locally! 

### Next:
1. Edit your information
2. Test changes in the browser
3. When happy, build: `npm run build`
4. Deploy to the internet

**Questions?** Check DEPLOYMENT_GUIDE.md for hosting options!

---

## 💡 Pro Tips

**Hot Reload Magic:**
- Save any file while `npm run dev` runs
- Changes appear instantly in browser
- No manual refresh needed!

**Fast Development:**
- Keep terminal with `npm run dev` open
- Edit in your code editor
- See changes real-time

**Keyboard Shortcuts:**
- `Ctrl+C` - Stop dev server
- `npm run dev` - Start dev server again

---

## 🎉 You're Good to Go!

Start editing and watching your portfolio come to life in real-time!

```bash
npm run dev
```

Open http://localhost:5173 and start customizing! 🚀
