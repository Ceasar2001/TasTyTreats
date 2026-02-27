# Performance Optimization Guide

This guide covers best practices and techniques to ensure your Tas Ty Treats website loads quickly and performs well.

## 📊 Current Optimizations

The website already includes several performance optimizations:

✅ Lazy loading for images
✅ Optimized image URLs with size parameters
✅ Motion animations with GPU acceleration
✅ Code splitting with Vite
✅ Semantic HTML for better parsing
✅ Minimal dependencies
✅ Modern CSS with Tailwind
✅ Efficient React components with hooks

---

## 🖼️ Image Optimization

### Current Setup

All images use the `ImageWithFallback` component with lazy loading:

```tsx
<ImageWithFallback
  src="image-url.jpg"
  alt="descriptive alt text"
  loading="lazy"
/>
```

### Further Optimization

#### 1. Use Optimized URLs

When using Unsplash images, add parameters:
```
?w=800&h=600&q=80&fit=crop
```

- `w`: width (pixels)
- `h`: height (pixels)
- `q`: quality (1-100, 80 is optimal)
- `fit`: crop method

#### 2. Preload Hero Image

For the hero background, add to SEO component:

```tsx
<link
  rel="preload"
  as="image"
  href="your-hero-image.jpg"
  type="image/jpeg"
/>
```

#### 3. Use Modern Image Formats

When using your own images:
- WebP for better compression
- AVIF for even better compression
- Provide fallbacks for older browsers

---

## ⚡ Loading Performance

### Measure Current Performance

1. **Google PageSpeed Insights**
   - Visit: https://pagespeed.web.dev/
   - Enter your URL
   - Review suggestions

2. **Lighthouse (Chrome DevTools)**
   - Open Chrome DevTools (F12)
   - Go to "Lighthouse" tab
   - Click "Generate report"

3. **WebPageTest**
   - Visit: https://www.webpagetest.org/
   - Test from multiple locations

### Target Scores

Aim for these Lighthouse scores:
- Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 100

---

## 🚀 Code Optimization

### 1. Bundle Size Analysis

Check what's in your bundle:

```bash
npm run build
```

Review the build output for large dependencies.

### 2. Code Splitting

Lazy load heavy components:

```tsx
import { lazy, Suspense } from 'react';

const Gallery = lazy(() => import('./components/Gallery'));

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Gallery />
    </Suspense>
  );
}
```

### 3. Remove Unused Code

Check for:
- Unused imports
- Unused CSS
- Unused dependencies

---

## 🎨 Animation Performance

### Current Optimizations

Motion animations already use:
- GPU-accelerated transforms
- `will-change` optimization
- Reduced motion for accessibility

### Best Practices

1. **Animate transform and opacity only**
   ```tsx
   // Good ✅
   animate={{ x: 100, opacity: 1 }}
   
   // Avoid ❌
   animate={{ width: 100, marginLeft: 20 }}
   ```

2. **Use `whileInView` sparingly**
   ```tsx
   <motion.div
     initial={{ opacity: 0 }}
     whileInView={{ opacity: 1 }}
     viewport={{ once: true }}  // Animate only once
   >
   ```

---

## 🌐 Network Optimization

### 1. Enable Compression

Most hosting platforms (Vercel, Netlify) automatically enable gzip/brotli compression.

Verify compression:
```bash
curl -H "Accept-Encoding: gzip" -I https://your-site.com
```

### 2. CDN Usage

Both Vercel and Netlify provide automatic CDN:
- Assets served from edge locations
- Reduced latency globally
- Automatic cache management

### 3. HTTP/2

Modern hosting platforms use HTTP/2 by default:
- Multiplexing
- Header compression
- Server push

---

## 📦 Caching Strategy

### Browser Caching

Configured in `vercel.json` and `netlify.toml`:

```toml
# Static assets cached for 1 year
[[headers]]
  for = "/assets/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"
```

### Service Worker (Optional)

To add offline support:

1. Install workbox:
   ```bash
   npm install -D vite-plugin-pwa
   ```

2. Configure in `vite.config.ts`:
   ```typescript
   import { VitePWA } from 'vite-plugin-pwa';
   
   export default defineConfig({
     plugins: [
       VitePWA({
         registerType: 'autoUpdate',
         workbox: {
           globPatterns: ['**/*.{js,css,html,ico,png,svg}']
         }
       })
     ]
   });
   ```

---

## 🔍 SEO Performance

### 1. Structured Data

Already implemented with JSON-LD schema.

Validate at:
- https://search.google.com/test/rich-results

### 2. Core Web Vitals

Monitor these metrics:
- **LCP** (Largest Contentful Paint): < 2.5s
- **FID** (First Input Delay): < 100ms
- **CLS** (Cumulative Layout Shift): < 0.1

### 3. Mobile Performance

Ensure mobile scores are high:
```bash
# Test mobile performance
lighthouse https://your-site.com --preset=mobile
```

---

## 📱 Mobile Optimization

### Current Mobile Features

✅ Mobile-first responsive design
✅ Touch-friendly buttons (min 44px)
✅ Readable text (16px base)
✅ Optimized images for mobile
✅ Hamburger menu for navigation

### Additional Optimizations

#### 1. Reduce Motion for Mobile

```tsx
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

<motion.div
  animate={prefersReducedMotion ? {} : { y: 100 }}
>
```

#### 2. Touch Gestures

Add swipe gestures for gallery:
```tsx
import { motion } from 'motion/react';

<motion.div
  drag="x"
  dragConstraints={{ left: -100, right: 100 }}
>
```

---

## 🛠️ Build Optimization

### Vite Configuration

Optimize your `vite.config.ts`:

```typescript
export default defineConfig({
  build: {
    target: 'es2015',
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true, // Remove console.logs
      },
    },
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          motion: ['motion/react'],
        },
      },
    },
  },
});
```

### Tree Shaking

Ensure imports are tree-shakeable:

```tsx
// Good ✅
import { FiMenu } from 'react-icons/fi';

// Avoid ❌
import * as Icons from 'react-icons/fi';
```

---

## 📈 Monitoring Performance

### Real User Monitoring (RUM)

Add analytics to track real-world performance:

#### Google Analytics 4

```tsx
// Add to SEO component
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-XXXXXXXXXX');
  `}
</script>
```

### Performance API

Track custom metrics:

```tsx
// Measure component load time
useEffect(() => {
  const start = performance.now();
  
  return () => {
    const duration = performance.now() - start;
    console.log(`Component loaded in ${duration}ms`);
  };
}, []);
```

---

## 🎯 Performance Checklist

Before deploying, verify:

### Images
- [ ] All images have alt text
- [ ] Images use lazy loading
- [ ] Hero image is preloaded
- [ ] Images are properly sized
- [ ] Image formats are optimized

### Code
- [ ] No console.logs in production
- [ ] Unused code removed
- [ ] Dependencies are up to date
- [ ] Bundle size is reasonable

### Loading
- [ ] First Contentful Paint < 1.8s
- [ ] Largest Contentful Paint < 2.5s
- [ ] Time to Interactive < 3.8s
- [ ] Speed Index < 3.4s

### SEO
- [ ] Structured data validates
- [ ] Meta tags are present
- [ ] Sitemap is accessible
- [ ] Robots.txt is configured

### Mobile
- [ ] Touch targets are 44px+
- [ ] Text is readable without zoom
- [ ] No horizontal scrolling
- [ ] Mobile menu works perfectly

---

## 🔧 Troubleshooting Slow Performance

### Issue: Slow Initial Load

**Causes:**
- Large bundle size
- Too many dependencies
- Unoptimized images

**Solutions:**
1. Code split heavy components
2. Remove unused dependencies
3. Optimize and compress images
4. Enable lazy loading

### Issue: Janky Animations

**Causes:**
- Animating expensive properties
- Too many simultaneous animations
- No GPU acceleration

**Solutions:**
1. Only animate transform and opacity
2. Reduce number of animations
3. Use `will-change` CSS property
4. Test on lower-end devices

### Issue: Poor Mobile Performance

**Causes:**
- Large images on mobile
- Complex layouts
- Heavy JavaScript

**Solutions:**
1. Serve smaller images to mobile
2. Simplify mobile layouts
3. Reduce JavaScript execution
4. Test on real mobile devices

---

## 📚 Performance Resources

### Tools
- [PageSpeed Insights](https://pagespeed.web.dev/)
- [WebPageTest](https://www.webpagetest.org/)
- [GTmetrix](https://gtmetrix.com/)
- [Chrome DevTools](https://developer.chrome.com/docs/devtools/)

### Guides
- [Web.dev Performance](https://web.dev/performance/)
- [React Performance](https://react.dev/learn/render-and-commit)
- [Motion Performance](https://motion.dev/docs/react-performance)
- [Vite Performance](https://vitejs.dev/guide/performance.html)

---

## 🎉 Performance Goals

Target these metrics for excellent user experience:

| Metric | Target | Current Status |
|--------|--------|----------------|
| FCP | < 1.8s | ⚡ Optimized |
| LCP | < 2.5s | ⚡ Optimized |
| TTI | < 3.8s | ⚡ Optimized |
| CLS | < 0.1 | ⚡ Optimized |
| Speed Index | < 3.4s | ⚡ Optimized |

Keep monitoring and optimizing! 🚀
