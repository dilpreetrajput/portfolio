# Complete Fix Guide - Modern Hero Portfolio

If the portfolio isn't working, follow these exact steps:

## ⚠️ CRITICAL: Do This First

### Step 1: Complete Clean Install

Open Windows Command Prompt or PowerShell and run:

```bash
cd C:\Users\dilpr\OneDrive\Documents\Claude\Projects\portfolio
```

### Step 2: Remove Old Files

```bash
rmdir node_modules /s /q
del package-lock.json
```

If you get permission errors, try:
```bash
rmdir /s /q node_modules
```

### Step 3: Clear npm Cache

```bash
npm cache clean --force
```

### Step 4: Fresh Install

```bash
npm install
```

**Wait for it to complete.** You should see:
```
added X packages in Xs
```

### Step 5: Start the Dev Server

```bash
npm run dev
```

You should see:
```
VITE v5.0.0 ready in XXX ms

➜  Local:   http://localhost:5173/
```

### Step 6: Browser Should Open

If it doesn't, manually open: **http://localhost:5173**

---

## ✅ What You Should See

1. **Navigation Bar** (top, fixed)
   - Logo: "Logoipsum"
   - Menu: Platform, Features, Projects, Community, Contact
   - Buttons: Sign Up, Log In

2. **Hero Section** (centered)
   - Black "New" badge
   - Gray box: "Discover what's possible"
   - Large headline: "Transform Data Quickly"
   - Subtitle text
   - Search box with all controls

3. **Video Background** (looping behind everything)
   - Should fade in smoothly
   - Fade out when ending
   - Loop infinitely

---

## 🆘 Troubleshooting

### Issue 1: "npm ERR! Could not determine constructor"

**Solution:**
```bash
rmdir /s /q node_modules
npm cache clean --force
npm install --legacy-peer-deps
```

### Issue 2: "Port 5173 already in use"

**Solution:** Edit `vite.config.ts` and change port:
```typescript
server: {
  port: 3000,  // Change to 3000
  open: true
}
```

Then run:
```bash
npm run dev
```

### Issue 3: "Module not found" or "Cannot find module"

**Solution:**
```bash
# Stop the dev server (Ctrl+C)
rmdir /s /q node_modules
npm install
npm run dev
```

### Issue 4: Blank page / nothing shows up

**Solution:**
1. Open DevTools (F12)
2. Go to Console tab
3. **Copy any error messages**
4. Send them to me

Common causes:
- Port conflict
- Missing node_modules
- Browser cache

Try:
```bash
# Stop server (Ctrl+C)
npm run dev
```

And hard refresh browser: **Ctrl+Shift+R**

### Issue 5: "react is not defined"

**Solution:** All components already have `import React from 'react'` at the top. Just run:
```bash
npm install
npm run dev
```

### Issue 6: "Cannot find VideoBackground, Navigation, or Hero"

**Solution:** All files exist. Run:
```bash
npm install
npm run dev
```

If still failing, delete and reinstall:
```bash
rmdir /s /q node_modules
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
   - White background
   - Black text
   - Navigation at top
   - Hero content centered
   - Video background fading

---

## 📋 Final Checklist

- [ ] Navigated to correct folder: `C:\Users\dilpr\OneDrive\Documents\Claude\Projects\portfolio`
- [ ] Deleted node_modules folder
- [ ] Deleted package-lock.json
- [ ] Ran `npm cache clean --force`
- [ ] Ran `npm install` (waited for completion)
- [ ] Ran `npm run dev`
- [ ] Browser opened or manually opened http://localhost:5173
- [ ] No red errors in terminal
- [ ] See navigation bar and hero section
- [ ] Video is loading/playing in background

---

## 🚀 If All Else Fails

Start completely fresh:

```bash
cd C:\Users\dilpr\OneDrive\Documents\Claude\Projects\portfolio

# Delete everything
rmdir /s /q node_modules
del package-lock.json

# Clear npm
npm cache clean --force

# Fresh install with no optional deps
npm install --no-optional

# Try dev
npm run dev
```

---

## 💬 Tell Me if This Doesn't Work

When you run the steps above, **let me know:**

1. Which step failed?
2. What's the **exact error message**?
3. Copy the **full error text** from terminal

Then I can fix it specifically for you! 🎯
