# Tas Ty Treats - Business Website

A modern, SEO-optimized, mobile-first business website for Tas Ty Treats, a food business located in Balantiyong Maon, Butuan City, Philippines.

## 🚀 Features

- **Modern & Responsive Design**: Mobile-first approach with beautiful animations
- **SEO Optimized**: Complete meta tags, structured data (JSON-LD), sitemap, and robots.txt
- **Performance**: Lazy loading images, optimized assets, and smooth animations
- **Accessibility**: Semantic HTML5, proper ARIA labels, and keyboard navigation
- **Interactive Components**: 
  - Sticky navigation with mobile hamburger menu
  - Smooth scrolling between sections
  - Animated section transitions
  - Masonry gallery with lightbox modal
  - Scroll-to-top button
  - Floating order button

## 📋 Tech Stack

- **React 18.3.1** - UI Library
- **TypeScript** - Type Safety
- **Vite 6.3.5** - Build Tool
- **Tailwind CSS 4.1.12** - Styling
- **Motion (Framer Motion)** - Animations
- **React Icons** - Icon Library
- **React Helmet Async** - SEO Meta Management
- **React Responsive Masonry** - Gallery Layout

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd tas-ty-treats
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   pnpm install
   # or
   yarn install
   ```

3. **Start development server**
   ```bash
   npm run dev
   # or
   pnpm dev
   # or
   yarn dev
   ```

4. **Build for production**
   ```bash
   npm run build
   # or
   pnpm build
   # or
   yarn build
   ```

## 🏗️ Project Structure

```
/
├── public/
│   ├── sitemap.xml          # SEO sitemap
│   └── robots.txt           # Search engine crawling rules
├── src/
│   ├── app/
│   │   ├── components/      # React components
│   │   │   ├── About.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Gallery.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── Location.tsx
│   │   │   ├── Menu.tsx
│   │   │   ├── Navbar.tsx
│   │   │   ├── SEO.tsx
│   │   │   ├── ScrollToTop.tsx
│   │   │   └── FloatingOrderButton.tsx
│   │   ├── data/            # Data files
│   │   │   └── menuData.ts
│   │   ├── types/           # TypeScript types
│   │   │   └── menu.ts
│   │   └── App.tsx          # Main app component
│   └── styles/              # CSS styles
│       ├── fonts.css
│       └── theme.css
├── package.json
└── README.md
```

## 🎨 Design Features

- **Bold Typography**: Clean, modern font hierarchy
- **Warm Colors**: Orange (#F97316), Red (#EF4444), Yellow accents
- **Street Food Vibe**: Youthful and energetic design
- **Card-Based Layouts**: Clean spacing and organization
- **Glassmorphism Effects**: Modern backdrop blur effects
- **Smooth Animations**: Motion-based transitions and hover effects

## 📱 Sections

1. **Hero Section**: Eye-catching hero with CTA buttons and delivery info
2. **About Section**: Brand story with key features
3. **Menu Section**: Filterable menu with categories (Burgers, Pasta, Snacks, Drinks)
4. **Gallery Section**: Masonry grid with lightbox modal
5. **Location & Contact**: Google Maps embed and contact information
6. **Footer**: Links, contact info, and copyright

## 🔍 SEO Features

- ✅ Semantic HTML5 structure
- ✅ Optimized title and meta descriptions
- ✅ Open Graph tags for social sharing
- ✅ Twitter Card meta tags
- ✅ JSON-LD structured data (Restaurant schema)
- ✅ Sitemap.xml for search engines
- ✅ Robots.txt configuration
- ✅ Canonical URLs
- ✅ Optimized image alt attributes
- ✅ Lazy loading images
- ✅ Proper heading hierarchy (single H1, then H2, H3)

### Target Keywords

- "Tas Ty Treats Butuan City"
- "Buy 1 Take 1 Burger Butuan"
- "Affordable Milktea in Butuan"
- "Late night food Butuan City"
- "Butuan street food"
- "Balantiyong Maon food"

## 🚀 Deployment

### Vercel

1. Push your code to GitHub
2. Import project on [Vercel](https://vercel.com)
3. Configure build settings (auto-detected for Vite)
4. Deploy!

### Netlify

1. Push your code to GitHub
2. Import project on [Netlify](https://netlify.com)
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy!

## 📞 Business Information

- **Business Name**: Tas Ty Treats
- **Location**: Balantiyong Maon, Butuan City, Agusan del Norte, Philippines
- **Hours**: Monday - Saturday, 5:00 PM - 12:00 Midnight (Closed Sunday)
- **Services**: Dine-in, Takeout, Delivery (until 12 midnight)
- **Facebook**: [facebook.com/carmen.peanuts.5](https://web.facebook.com/carmen.peanuts.5)

## 🛠️ Customization

### Update Menu Items

Edit `/src/app/data/menuData.ts` to add, remove, or modify menu items.

### Change Colors

Update color values in component files (search for `orange-500`, `red-500`, etc.) or extend Tailwind theme.

### Modify Contact Information

Update contact details in `/src/app/components/Location.tsx` and `/src/app/components/Footer.tsx`.

### SEO Settings

Modify SEO meta tags in `/src/app/components/SEO.tsx`.

## 📄 License

This project is created for Tas Ty Treats. All rights reserved.

## 💖 Credits

Designed with ❤️ for Tas Ty Treats

---

**Note**: Remember to replace placeholder contact numbers and update the Google Maps embed URL with the exact location coordinates for Balantiyong Maon, Butuan City.
