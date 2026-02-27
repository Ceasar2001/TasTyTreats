# Deployment Guide - Tas Ty Treats Website

This guide provides step-by-step instructions for deploying your Tas Ty Treats website to production.

## 🚀 Quick Deploy Options

### Option 1: Vercel (Recommended)

Vercel provides the easiest deployment experience for Vite applications with automatic builds and deployments.

#### Steps:

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Tas Ty Treats website"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Import your GitHub repository
   - Vercel will auto-detect Vite configuration
   - Click "Deploy"

3. **Custom Domain (Optional)**
   - Go to Project Settings → Domains
   - Add your custom domain (e.g., tastytreats-butuan.com)
   - Follow DNS configuration instructions

#### Vercel CLI Deployment

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

---

### Option 2: Netlify

Netlify is another excellent option with similar ease of deployment.

#### Steps:

1. **Push to GitHub** (same as Vercel steps above)

2. **Deploy to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Click "New site from Git"
   - Connect to your GitHub repository
   - Build settings (auto-detected):
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click "Deploy site"

3. **Custom Domain (Optional)**
   - Go to Site Settings → Domain Management
   - Add custom domain
   - Configure DNS settings

#### Netlify CLI Deployment

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Initialize site
netlify init

# Deploy
netlify deploy

# Deploy to production
netlify deploy --prod
```

---

### Option 3: GitHub Pages

For free hosting directly from your GitHub repository.

#### Steps:

1. **Install gh-pages package**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**
   Add to scripts:
   ```json
   {
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. **Update vite.config.ts**
   Add base URL:
   ```typescript
   export default defineConfig({
     base: '/your-repo-name/',
     // ... rest of config
   })
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

5. **Enable GitHub Pages**
   - Go to repository Settings → Pages
   - Source: `gh-pages` branch
   - Save

---

## 📋 Pre-Deployment Checklist

Before deploying, ensure you've completed these tasks:

### ✅ Content Updates

- [ ] Replace placeholder contact number in `/src/app/components/Location.tsx`
- [ ] Replace placeholder contact number in `/src/app/components/Footer.tsx`
- [ ] Update Google Maps embed URL with exact coordinates
- [ ] Verify all menu items and prices in `/src/app/data/menuData.ts`
- [ ] Check all image URLs are accessible
- [ ] Verify Facebook page links are correct

### ✅ SEO Configuration

- [ ] Update canonical URL in `/src/app/components/SEO.tsx`
- [ ] Update sitemap URLs in `/public/sitemap.xml`
- [ ] Verify structured data (JSON-LD) has correct business info
- [ ] Test meta tags using [Facebook Debugger](https://developers.facebook.com/tools/debug/)
- [ ] Test meta tags using [Twitter Card Validator](https://cards-dev.twitter.com/validator)

### ✅ Performance Optimization

- [ ] Images are optimized and properly sized
- [ ] Lazy loading is enabled for images
- [ ] Remove any console.logs from production code
- [ ] Test site on mobile devices
- [ ] Check page load speed with [PageSpeed Insights](https://pagespeed.web.dev/)

### ✅ Testing

- [ ] Test all navigation links
- [ ] Test smooth scrolling functionality
- [ ] Verify mobile hamburger menu works
- [ ] Test gallery lightbox functionality
- [ ] Check all external links (Facebook, Messenger)
- [ ] Test on multiple browsers (Chrome, Firefox, Safari, Edge)
- [ ] Test on multiple devices (mobile, tablet, desktop)

---

## 🔧 Environment Variables

If you need to use environment variables:

1. **Copy `.env.example` to `.env`**
   ```bash
   cp .env.example .env
   ```

2. **Update values in `.env`**

3. **Add environment variables in hosting platform**
   - **Vercel**: Project Settings → Environment Variables
   - **Netlify**: Site Settings → Environment Variables

---

## 🌐 Custom Domain Setup

### DNS Configuration

After purchasing a domain, configure these DNS records:

#### For Vercel:
```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

#### For Netlify:
```
Type: A
Name: @
Value: 75.2.60.5

Type: CNAME
Name: www
Value: YOUR-SITE-NAME.netlify.app
```

---

## 📊 Post-Deployment

### Analytics Setup (Optional)

1. **Google Analytics**
   - Create GA4 property at [analytics.google.com](https://analytics.google.com)
   - Add tracking code to SEO component

2. **Facebook Pixel**
   - Create pixel at [facebook.com/business](https://facebook.com/business)
   - Add pixel code to track conversions

### Submit to Search Engines

1. **Google Search Console**
   - Go to [search.google.com/search-console](https://search.google.com/search-console)
   - Add and verify your property
   - Submit sitemap: `https://yoursite.com/sitemap.xml`

2. **Bing Webmaster Tools**
   - Go to [bing.com/webmasters](https://bing.com/webmasters)
   - Add and verify your site
   - Submit sitemap

### Social Media Integration

1. **Facebook Business Page**
   - Link website to Facebook page
   - Add "Order Now" button pointing to website
   - Post about new website

2. **Google My Business**
   - Create/claim business listing
   - Add website URL
   - Upload photos
   - Encourage customer reviews

---

## 🔍 Monitoring & Maintenance

### Performance Monitoring
- Use Google PageSpeed Insights monthly
- Monitor Core Web Vitals
- Check mobile usability

### Content Updates
- Update menu items as needed
- Add new gallery images regularly
- Keep business hours current
- Update seasonal promotions

### SEO Maintenance
- Monitor search rankings for target keywords
- Update meta descriptions seasonally
- Add new content/blog posts (optional)
- Build backlinks from local directories

---

## 🆘 Troubleshooting

### Common Issues

**Build fails:**
- Check Node.js version (should be 18+)
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Check for syntax errors in recent changes

**Images not loading:**
- Verify image URLs are accessible
- Check CORS policies
- Ensure images are optimized and not too large

**Routing issues:**
- Verify rewrites configuration in `vercel.json` or `netlify.toml`
- Check that smooth scrolling JavaScript is working

**SEO tags not showing:**
- Check React Helmet async provider is wrapping App
- Use browser dev tools to inspect head tags
- Clear browser cache

---

## 📞 Support

For technical issues or questions:
- Review documentation in README.md
- Check deployment platform documentation
- Test locally first: `npm run dev`

---

## 🎉 Success!

Once deployed, your Tas Ty Treats website will be live and ready to attract customers!

**Remember to:**
- Share the website link on social media
- Add to Google My Business
- Include in marketing materials
- Monitor analytics and performance

Good luck! 🍔🥤
