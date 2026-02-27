# Customization Guide - Tas Ty Treats Website

This guide will help you customize various aspects of your Tas Ty Treats website.

## 📝 Table of Contents

1. [Updating Business Information](#updating-business-information)
2. [Managing Menu Items](#managing-menu-items)
3. [Gallery Images](#gallery-images)
4. [Color Scheme](#color-scheme)
5. [Typography](#typography)
6. [SEO Configuration](#seo-configuration)
7. [Contact Information](#contact-information)
8. [Business Hours](#business-hours)

---

## 🏢 Updating Business Information

### Location & Contact Details

**File: `/src/app/components/Location.tsx`**

Update the contact number (line ~56):
```tsx
<span>+63 XXX XXX XXXX</span>
```

Update Google Maps embed URL (line ~119):
```tsx
src="YOUR_GOOGLE_MAPS_EMBED_URL"
```

**To get Google Maps embed URL:**
1. Go to [Google Maps](https://maps.google.com)
2. Search for your exact address
3. Click "Share" → "Embed a map"
4. Copy the iframe src URL

---

## 🍔 Managing Menu Items

### Adding/Editing Menu Items

**File: `/src/app/data/menuData.ts`**

Each menu item follows this structure:

```typescript
{
  id: 'unique-id',                    // Unique identifier
  name: 'Item Name',                  // Display name
  description: 'SEO-friendly description with keywords',
  price: '₱99',                       // Price in PHP
  image: 'https://image-url.com',     // Image URL
  category: 'Burgers',                // Category (Burgers, Pasta, Snacks, or Drinks)
  alt: 'SEO-optimized alt text'       // Image alt text for SEO
}
```

### Example: Adding a New Burger

```typescript
{
  id: 'cheese-burger',
  name: 'Cheese Burger',
  description: 'Classic burger with melted cheese, lettuce, and special sauce',
  price: '₱65',
  image: 'https://images.unsplash.com/your-image-url',
  category: 'Burgers',
  alt: 'Cheese Burger - Delicious burgers at Tas Ty Treats Butuan City'
}
```

### Adding a New Category

1. Update the `MenuItem` type in `/src/app/types/menu.ts`:
```typescript
category: 'Burgers' | 'Pasta' | 'Snacks' | 'Drinks' | 'Desserts';
```

2. Add the category to the filter in `/src/app/components/Menu.tsx`:
```typescript
const categories = ['All', 'Burgers', 'Pasta', 'Snacks', 'Drinks', 'Desserts'];
```

---

## 🖼️ Gallery Images

### Adding Gallery Images

**File: `/src/app/data/menuData.ts`**

Add images to the `galleryImages` array:

```typescript
{
  id: 'gallery-7',
  url: 'https://images.unsplash.com/your-image',
  alt: 'Descriptive alt text including Tas Ty Treats Butuan City'
}
```

### Getting Images from Unsplash

1. Go to [Unsplash](https://unsplash.com)
2. Search for food-related images
3. Copy image URL
4. Add `?w=800&q=80` to optimize

Example:
```
https://images.unsplash.com/photo-xxx?w=800&q=80
```

### Best Practices for Images

- Use high-quality images (min 800px wide)
- Include "Tas Ty Treats Butuan City" in alt text for SEO
- Compress images before uploading
- Use consistent aspect ratios

---

## 🎨 Color Scheme

### Changing Brand Colors

The website uses Tailwind CSS classes for colors. Main colors are:

- **Orange**: `orange-500` (#F97316)
- **Red**: `red-500` (#EF4444)
- **Yellow**: Used as accents

### To Change Primary Color (Orange to Blue)

1. **Search and replace across all component files:**
   - `orange-500` → `blue-500`
   - `orange-600` → `blue-600`
   - `orange-400` → `blue-400`
   - `orange-100` → `blue-100`
   - `orange-50` → `blue-50`

2. **Update theme color in SEO component:**
   ```tsx
   <meta name="theme-color" content="#3B82F6" /> {/* Blue-500 */}
   ```

### Files to Update

- `/src/app/components/Navbar.tsx`
- `/src/app/components/Hero.tsx`
- `/src/app/components/About.tsx`
- `/src/app/components/Menu.tsx`
- `/src/app/components/Gallery.tsx`
- `/src/app/components/Location.tsx`
- `/src/app/components/Footer.tsx`
- `/src/app/components/ScrollToTop.tsx`
- `/src/app/components/FloatingOrderButton.tsx`
- `/src/app/components/SEO.tsx`

---

## ✍️ Typography

### Changing Font Family

**File: `/src/styles/fonts.css`**

Replace the Google Fonts import:

```css
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&display=swap');

body {
  font-family: 'Poppins', sans-serif;
}
```

### Available Google Fonts

Popular choices for food businesses:
- **Poppins**: Modern, friendly
- **Montserrat**: Clean, professional
- **Nunito**: Rounded, approachable
- **Raleway**: Elegant, sophisticated

Browse all at [Google Fonts](https://fonts.google.com)

---

## 🔍 SEO Configuration

### Updating Meta Tags

**File: `/src/app/components/SEO.tsx`**

Update default values:

```typescript
title = 'Your Custom Title'
description = 'Your custom description with keywords'
canonicalUrl = 'https://your-domain.com'
```

### Customizing Keywords

Update the keywords meta tag:

```tsx
<meta name="keywords" content="your, custom, keywords, here" />
```

### Updating Structured Data

Modify the `structuredData` object in SEO.tsx:

```typescript
"telephone": "+63-XXX-XXX-XXXX",  // Your actual number
"priceRange": "₱₱",               // Price range (₱, ₱₱, or ₱₱₱)
```

### Updating Sitemap

**File: `/public/sitemap.xml`**

Replace all instances of `tasty-treats-butuan.com` with your domain.

---

## 📞 Contact Information

### Facebook & Messenger Links

**Files to update:**

1. `/src/app/components/Location.tsx` (lines ~75-90)
2. `/src/app/components/Menu.tsx` (line ~115)
3. `/src/app/components/Footer.tsx` (line ~36)
4. `/src/app/components/FloatingOrderButton.tsx` (line ~7)

Replace:
```tsx
href="https://web.facebook.com/carmen.peanuts.5"
href="https://m.me/carmen.peanuts.5"
```

With your Facebook page URLs.

### Phone Number

Search for `+63-XXX-XXX-XXXX` across all files and replace with actual number.

---

## ⏰ Business Hours

### Updating Operating Hours

**File: `/src/app/components/Location.tsx`**

Modify the `businessHours` array (around line 11):

```typescript
const businessHours = [
  { days: 'Monday - Friday', hours: '4:00 PM - 11:00 PM' },
  { days: 'Saturday - Sunday', hours: '3:00 PM - 12:00 AM' }
];
```

### Update in Multiple Places

Don't forget to update hours in:

1. **Hero Section** (`/src/app/components/Hero.tsx`):
   ```tsx
   Open Daily • 5:00 PM - 12:00 Midnight
   ```

2. **SEO Structured Data** (`/src/app/components/SEO.tsx`):
   ```typescript
   "opens": "17:00",
   "closes": "00:00"
   ```

3. **Footer** (`/src/app/components/Footer.tsx`):
   ```tsx
   Mon - Sat: 5:00 PM - 12:00 AM
   ```

---

## 🎯 Advanced Customization

### Adding a Dark Mode Toggle

The website supports dark mode (CSS variables are already configured).

To add a toggle button:

1. Install `next-themes` (already installed)
2. Wrap App in ThemeProvider
3. Create a toggle component

### Adding a Blog Section

1. Create `/src/app/components/Blog.tsx`
2. Add blog data in `/src/app/data/blogData.ts`
3. Import and add to App.tsx
4. Update navigation

### Adding Online Ordering

For full e-commerce functionality, consider:
- Integrating with food delivery platforms (GrabFood, FoodPanda)
- Using third-party ordering widgets
- Building custom ordering with a backend (requires Supabase or similar)

---

## 🆘 Need Help?

### Common Issues

**Images not showing:**
- Check image URL is accessible
- Verify URL format is correct
- Check browser console for errors

**Colors not changing:**
- Make sure you've updated all files
- Clear browser cache
- Check Tailwind class names are correct

**SEO tags not updating:**
- Clear browser cache
- Check React Helmet async is working
- Verify meta tags in browser dev tools

### Testing Your Changes

1. **Local Development:**
   ```bash
   npm run dev
   ```

2. **Build Test:**
   ```bash
   npm run build
   ```

3. **SEO Testing:**
   - [Facebook Debugger](https://developers.facebook.com/tools/debug/)
   - [Twitter Card Validator](https://cards-dev.twitter.com/validator)
   - [Google Rich Results Test](https://search.google.com/test/rich-results)

---

## 📚 Resources

- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [React Documentation](https://react.dev)
- [Motion Documentation](https://motion.dev/docs/react-quick-start)
- [Schema.org Restaurant](https://schema.org/Restaurant)

---

## ✅ Customization Checklist

Before going live, make sure you've updated:

- [ ] Business name and logo
- [ ] Contact phone number
- [ ] Facebook/Messenger links
- [ ] Google Maps location
- [ ] Business hours (all instances)
- [ ] Menu items and prices
- [ ] Gallery images
- [ ] SEO meta tags
- [ ] Sitemap URLs
- [ ] Domain in robots.txt
- [ ] Structured data (JSON-LD)
- [ ] Theme colors (optional)
- [ ] Fonts (optional)

Happy customizing! 🎨
