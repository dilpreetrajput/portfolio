# Deployment Guide - Put Your Portfolio on Any Website

This guide shows you how to deploy your portfolio to any platform you want. It's completely **portable** and works everywhere.

## 🎯 Quick Options

### Option 1: Vercel (Easiest - Recommended)
**Time: 5 minutes | Cost: Free**

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Add New" → "Project"
4. Select your portfolio repository
5. Click "Deploy"
6. Your site is live! (auto-updates when you push to GitHub)

**Your URL:** `yourname.vercel.app`

---

### Option 2: Netlify
**Time: 5 minutes | Cost: Free**

1. Build your project: `npm run build`
2. Go to [netlify.com](https://netlify.com)
3. Drag and drop the `dist/` folder
4. Your site is live!

**Your URL:** `randomname.netlify.app` (customize in settings)

---

### Option 3: GitHub Pages
**Time: 10 minutes | Cost: Free**

1. Edit `vite.config.ts` and add:
   ```typescript
   export default defineConfig({
     base: '/portfolio/', // Change to your repo name
     // ... rest of config
   })
   ```

2. Build: `npm run build`

3. Push to GitHub `gh-pages` branch:
   ```bash
   npm install --save-dev gh-pages
   # Add to package.json scripts:
   # "deploy": "npm run build && npx gh-pages -d dist"
   npm run deploy
   ```

4. Go to GitHub → Settings → Pages
5. Select `gh-pages` branch
6. Your site is live!

**Your URL:** `github.com/username/portfolio`

---

### Option 4: AWS S3 + CloudFront
**Time: 15 minutes | Cost: Very cheap (~$1/month)**

1. Build: `npm run build`
2. Go to AWS Console → S3
3. Create bucket for your portfolio
4. Upload `dist/` folder
5. Enable "Static website hosting"
6. Create CloudFront distribution
7. Your site is live!

**Your URL:** Custom domain or AWS CloudFront URL

---

### Option 5: Traditional Hosting (GoDaddy, Bluehost, etc.)
**Time: 15 minutes | Cost: $3-10/month**

1. Build: `npm run build`
2. Upload `dist/` folder via FTP/File Manager
3. Set public folder to `dist/`
4. Your site is live!

---

### Option 6: Docker + Any Server
**Time: 20 minutes | Cost: Custom**

1. Create `Dockerfile`:
```dockerfile
FROM node:18 AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

2. Build image: `docker build -t portfolio .`
3. Run: `docker run -p 80:80 portfolio`
4. Deploy to any Docker host (AWS, DigitalOcean, Heroku, etc.)

---

## 📋 Pre-Deployment Checklist

Before deploying, make sure:

- [ ] Update your name and info in `Hero.tsx`
- [ ] Update project descriptions in `Projects.tsx`
- [ ] Update skills in `Skills.tsx`
- [ ] Update experience in `Experience.tsx`
- [ ] Update contact info in `Contact.tsx`
- [ ] Update video URL in `App.tsx`
- [ ] Test locally: `npm run dev`
- [ ] Build succeeds: `npm run build`
- [ ] No errors in browser console

## 🔧 Pre-Deployment Build

Run these before deploying:

```bash
# 1. Install dependencies
npm install

# 2. Build for production
npm run build

# 3. Preview production build
npm run preview
```

The `dist/` folder is ready to deploy anywhere!

## 🌍 Getting Your Own Domain

### Options:
1. **Vercel/Netlify built-in domains** (Free)
   - `yourname.vercel.app`
   - `yourname.netlify.app`

2. **Custom domain** ($10-15/year)
   - Buy from: Namecheap, GoDaddy, Google Domains
   - Point to your hosting platform
   - Most platforms have guides for this

### Recommended:
1. **Start with Vercel** (free, custom domain available)
2. **Buy custom domain** (dilpreetsingh.dev, dilpreet.dev, etc.)
3. **Connect to Vercel** (2 minutes setup)

---

## 🚀 Advanced: Custom Subdomain

If you have a main website, add your portfolio as a subdomain:

**Example:** `portfolio.dilpreetsingh.com`

### Steps:
1. Update DNS records with your domain registrar
2. Point subdomain to your hosting platform
3. Most platforms auto-detect subdomain setup

---

## 🔄 Keep It Updated

After deploying:

```bash
# Make changes locally
# Test: npm run dev
# Commit: git add . && git commit -m "Update projects"
# Push: git push origin main

# Most platforms auto-deploy on push!
```

---

## 🆘 Troubleshooting

### "Build failed"
```bash
npm install
npm run build
# Check error messages - usually missing dependencies
```

### "Site not loading"
- Check deployment URL is correct
- Clear browser cache
- Check base path in `vite.config.ts`

### "Videos not playing"
- Ensure video URL is publicly accessible
- Check CORS headers on video hosting
- Try different video format

### "Styles not loading"
- Clear browser cache
- Check build completed successfully
- Verify CSS is in `dist/` folder

---

## 📊 Estimated Costs

| Platform | Setup | Monthly | Domain | Total/Year |
|----------|-------|---------|--------|-----------|
| Vercel | Free | Free | $12 | $12 |
| Netlify | Free | Free | $12 | $12 |
| GitHub Pages | Free | Free | $12 | $12 |
| AWS S3 | Free | ~$1 | $12 | $24 |
| Hosting | Free | $5 | $12 | $72 |
| **Recommended** | Free | Free | $12 | **$12** |

---

## 🎯 Next Steps

1. **Choose platform** (Vercel recommended)
2. **Build locally:** `npm run build`
3. **Deploy:** Follow platform instructions
4. **Test:** Visit your live URL
5. **Celebrate!** 🎉

---

## 📞 Deployment Support

**For Vercel:** Visit [vercel.com/support](https://vercel.com/support)
**For Netlify:** Visit [netlify.com/support](https://netlify.com/support)
**For GitHub Pages:** Visit [pages.github.com](https://pages.github.com)

---

## 🎨 After Deployment

**Monitor your portfolio:**
- Check analytics (built into most platforms)
- Update projects regularly
- Keep CV/skills current
- Monitor for broken links

**Make it even better:**
- Add blog section
- Add testimonials
- Add case studies
- Add newsletter signup

---

**Questions?** Check the main README.md or create an issue on GitHub!

**Happy deploying! 🚀**
