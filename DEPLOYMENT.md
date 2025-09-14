# Deploy to Render

## Quick Deployment Steps:

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Deploy on Render:**
   - Go to [render.com](https://render.com)
   - Click "New +" → "Static Site"
   - Connect your GitHub repository
   - Use these settings:
     - **Build Command:** `npm run build`
     - **Publish Directory:** `dist`
     - **Node Version:** 18 or higher

3. **Performance Optimizations Applied:**
   - ✅ Image preloading for faster loading
   - ✅ Lazy loading for non-critical images
   - ✅ Code splitting for smaller bundles
   - ✅ Caching headers for static assets
   - ✅ Minified builds for production

## Before Deploying - Optimize Images:

**IMPORTANT:** Your images are currently ~3.2MB total. For faster loading:

1. Go to [TinyPNG.com](https://tinypng.com)
2. Upload and compress these files:
   - A1.jpg (704KB → ~70KB)
   - A2.jpg (725KB → ~70KB) 
   - A3.jpg (704KB → ~70KB)
   - A4.jpg (699KB → ~70KB)
   - A5.jpg (216KB → ~50KB)
3. Replace the files in your `public/` folder
4. This will reduce total size from 3.2MB to ~330KB (90% reduction!)

## Expected Performance:
- **Before optimization:** ~3-5 seconds load time
- **After optimization:** ~1-2 seconds load time
- **Lighthouse Score:** 90+ (after image optimization)

Your site will be available at: `https://your-app-name.onrender.com`
