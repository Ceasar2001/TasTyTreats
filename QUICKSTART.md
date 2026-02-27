# Quick Start Guide

Get your Tas Ty Treats website up and running in 5 minutes!

## ⚡ Fast Setup

### Prerequisites

- Node.js 18+ installed
- Git installed
- Code editor (VS Code recommended)

### Installation

```bash
# 1. Navigate to project directory
cd tas-ty-treats

# 2. Install dependencies
npm install
# or
pnpm install

# 3. Start development server
npm run dev

# 4. Open browser
# Visit: http://localhost:5173
```

That's it! Your website is now running locally.

---

## 🔧 Essential Customizations

Before deploying, update these critical items:

### 1. Contact Number (2 minutes)

**Files to update:**
- `/src/app/components/Location.tsx` (line ~75)
- `/src/app/components/Footer.tsx` (search for "+63-XXX-XXX-XXXX")
- `/src/app/components/SEO.tsx` (line ~38)

Replace `+63-XXX-XXX-XXXX` with your actual number.

### 2. Google Maps Location (3 minutes)

**File:** `/src/app/components/Location.tsx` (line ~119)

Get your embed URL:
1. Go to [Google Maps](https://maps.google.com)
2. Search for "Balantiyong Maon, Butuan City"
3. Click Share → Embed a map
4. Copy the `src` URL from the iframe
5. Paste in the file

### 3. Verify Facebook Links (1 minute)

Check these links work:
- `https://web.facebook.com/carmen.peanuts.5`
- `https://m.me/carmen.peanuts.5`

If not, update in:
- `/src/app/components/Location.tsx`
- `/src/app/components/Menu.tsx`
- `/src/app/components/Footer.tsx`
- `/src/app/components/FloatingOrderButton.tsx`

---

## 🚀 Deploy in 3 Steps

### Option A: Vercel (Easiest)

```bash
# 1. Push to GitHub
git init
git add .
git commit -m "Initial commit"
git push

# 2. Go to vercel.com
# 3. Import your GitHub repo and deploy
```

### Option B: Netlify

```bash
# 1. Push to GitHub (same as above)

# 2. Go to netlify.com
# 3. New site from Git → Deploy
```

---

## 📝 Quick Edits Guide

### Change Menu Items

**File:** `/src/app/data/menuData.ts`

Add item:
```typescript
{
  id: 'new-item',
  name: 'New Item Name',
  description: 'Description with keywords',
  price: '₱99',
  image: 'https://image-url.jpg',
  category: 'Burgers', // or Pasta, Snacks, Drinks
  alt: 'New item at Tas Ty Treats Butuan City'
}
```

### Change Colors

Search and replace across all files:
- `orange-500` → `blue-500` (or any color)

### Update Business Hours

**Files:**
- `/src/app/components/Hero.tsx` (display badge)
- `/src/app/components/Location.tsx` (hours list)
- `/src/app/components/Footer.tsx` (footer hours)
- `/src/app/components/SEO.tsx` (structured data)

---

## ✅ Pre-Deploy Checklist

```
[ ] Contact number updated
[ ] Google Maps embed updated
[ ] Facebook links verified
[ ] Menu items confirmed
[ ] Gallery images loaded
[ ] Test on mobile device
[ ] Build successful (npm run build)
```

---

## 🆘 Common Issues

**Port already in use?**
```bash
# Kill the process on port 5173
npx kill-port 5173

# Or use a different port
npm run dev -- --port 3000
```

**Build fails?**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

**Images not showing?**
- Check image URLs are valid
- Verify internet connection
- Check browser console for errors

---

## 📚 Full Documentation

For detailed guides, see:
- `README.md` - Complete documentation
- `CUSTOMIZATION.md` - Customization guide
- `DEPLOYMENT.md` - Deployment instructions
- `PERFORMANCE.md` - Performance tips
- `PROJECT_OVERVIEW.md` - Project details

---

## 🎯 Next Steps

1. ✅ Complete quick customizations
2. ✅ Test locally
3. ✅ Deploy to hosting
4. ✅ Configure custom domain (optional)
5. ✅ Submit to Google Search Console
6. ✅ Share on social media!

---

## 💡 Pro Tips

- Use `Ctrl + Shift + F` (or `Cmd + Shift + F` on Mac) in VS Code to search across all files
- Test on your actual phone using your local IP (e.g., `http://192.168.1.x:5173`)
- Keep your dependencies updated: `npm update`
- Monitor your live site with Google Analytics

---

**Need help?** Check the documentation or review the inline code comments.

**Ready to launch?** Your website is production-ready! 🚀
