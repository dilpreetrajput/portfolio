# 3D Portfolio Fix Guide

If your 3D portfolio isn't working, follow these exact steps:

## ⚠️ CRITICAL: Start Here

### Step 1: Navigate to Folder

```bash
cd C:\Users\dilpr\OneDrive\Documents\Claude\Projects\portfolio
```

### Step 2: Clean Everything

```bash
rmdir /s /q node_modules
del package-lock.json
```

If you get permission errors:
```bash
rmdir /s /q node_modules
```

### Step 3: Clear Cache

```bash
npm cache clean --force
```

### Step 4: Fresh Install (Including Three.js)

```bash
npm install
```

**Wait for completion.** You should see:
```
added X packages in Xs
```

### Step 5: Run Dev Server

```bash
npm run dev
```

You should see:
```
VITE v5.0.0 ready in XXX ms

➜  Local:   http://localhost:5173/
```

### Step 6: Check Browser

Browser should open automatically. If not, open: **http://localhost:5173**

---

## ✅ What You Should See

1. **3D Scene Background** - Animated rotating cubes
2. **Navigation Bar** (top, fixed) - Logo, menu items, Sign Up/Log In buttons
3. **Central Content** - "Transform Data" headline with subtitle
4. **Info Cards** (bottom) - Three interactive portfolio cards
5. **Interactivity** - Cubes respond to mouse movement, cards animate on hover

---

## 🆘 Troubleshooting

### Issue 1: "npm ERR! Could not determine constructor"

```bash
rmdir /s /q node_modules
npm cache clean --force
npm install --legacy-peer-deps
npm run dev
```

### Issue 2: Port 5173 already in use

Edit `vite.config.ts` and change:
```typescript
server: {
  port: 3000,  // Change to different port
  open: true
}
```

Then:
```bash
npm run dev
```

### Issue 3: "Module not found: three"

```bash
npm install three --save
npm run dev
```

### Issue 4: Blank page / Nothing shows up

1. Open DevTools (F12)
2. Go to Console tab
3. Copy any error messages
4. Hard refresh browser: **Ctrl+Shift+R**

Try:
```bash
# Stop server (Ctrl+C)
npm install
npm run dev
```

### Issue 5: "Cannot find module" errors

```bash
# Stop server (Ctrl+C)
rmdir /s /q node_modules
npm install
npm run dev
```

### Issue 6: Fonts not loading

- Wait 5-10 seconds for Google Fonts CDN
- Check Network tab in DevTools (F12 → Network)
- Try hard refresh: **Ctrl+Shift+R**

### Issue 7: 3D Scene not rendering (black/white screen)

1. Check browser console (F12)
2. Look for WebGL errors
3. Try disabling hardware acceleration and re-enable
4. Update graphics drivers

Run:
```bash
npm run dev
```

Hard refresh: **Ctrl+Shift+R**

### Issue 8: Mouse interaction not working

The 3D cubes should respond to mouse movement. If they don't:

1. Move mouse over the scene - cubes should follow
2. Check console for JavaScript errors
3. Try hard refresh: **Ctrl+Shift+R**

### Issue 9: Components undefined errors

All files should exist:
- ✅ src/components/Scene3D.tsx
- ✅ src/components/Navigation3D.tsx
- ✅ src/components/InfoOverlay3D.tsx
- ✅ src/App.tsx

If you get "Cannot find" errors:
```bash
npm install
npm run dev
```

### Issue 10: React-related errors

```bash
rmdir /s /q node_modules
npm cache clean --force
npm install
npm run dev
```

---

## 🔍 Verify Setup is Correct

After `npm run dev` succeeds, check:

1. **Terminal shows:**
   ```
   VITE v5.0.0 ready in XXX ms
   ➜  Local:   http://localhost:5173/
   ```

2. **No red errors** in terminal

3. **Browser opens** to localhost:5173

4. **You see:**
   - 3D cubes in background (animated)
   - White background
   - Black text
   - Navigation at top with "Logoipsum" logo
   - "Transform Data" headline in center
   - Three portfolio cards at bottom
   - Cards change color/scale when you hover

5. **Interactivity works:**
   - Move mouse - cubes follow cursor
   - Hover over cards - they animate upward and change color
   - Click buttons - they respond (may not do anything yet, but visually respond)

---

## 📋 Complete Checklist

- [ ] Navigated to: `C:\Users\dilpr\OneDrive\Documents\Claude\Projects\portfolio`
- [ ] Deleted node_modules folder
- [ ] Deleted package-lock.json
- [ ] Ran `npm cache clean --force`
- [ ] Ran `npm install` (waited for "added X packages")
- [ ] Ran `npm run dev`
- [ ] Browser opened or manually opened http://localhost:5173
- [ ] No red errors in terminal
- [ ] See 3D background with animated cubes
- [ ] See navigation bar with logo and menu
- [ ] See "Transform Data" headline in center
- [ ] See three portfolio cards at bottom
- [ ] Move mouse - cubes respond
- [ ] Hover over cards - they animate

---

## 🚀 If All Else Fails - Complete Fresh Install

```bash
cd C:\Users\dilpr\OneDrive\Documents\Claude\Projects\portfolio

# Delete everything
rmdir /s /q node_modules
del package-lock.json

# Clear npm
npm cache clean --force

# Fresh install
npm install --no-optional

# Start dev server
npm run dev

# Hard refresh browser
# Press: Ctrl+Shift+R in browser
```

---

## 💬 Tell Me If This Doesn't Work

If the above steps don't work, let me know:

1. **Which step failed?**
2. **What's the exact error message?** (copy from terminal)
3. **What do you see in the browser?** (or is it blank?)
4. **Any errors in browser console?** (F12 → Console tab)

With this info, I can fix it specifically for you! 🎯

---

## ✨ Key Features of Your 3D Portfolio

Once everything works:

- **Interactive 3D Scene** - Five rotating cubes that respond to mouse
- **Modern Navigation** - Fixed header with glassmorphism effect
- **Portfolio Cards** - Interactive cards with hover animations
- **Professional Design** - Clean white background, modern typography
- **Fully Responsive** - Works on desktop, tablet, mobile
- **Smooth Animations** - All transitions are buttery smooth
- **No Dependencies** - Minimal npm packages, fast load times

Enjoy! 🚀
