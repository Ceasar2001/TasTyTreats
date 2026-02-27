import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  canonicalUrl?: string;
  ogImage?: string;
}

export function SEO({ 
  title = 'Tas Ty Treats – Fresh, Affordable, Crave-Worthy Treats in Butuan City',
  description = 'Tas Ty Treats Butuan City offers Buy 1 Take 1 Burger, Affordable Milktea, Late night food delivery until 12 midnight. Dine-in, Takeout & Delivery at Balantiyong Maon, Butuan City.',
  canonicalUrl = 'https://tasty-treats-butuan.com',
  ogImage = 'https://images.unsplash.com/photo-1704095536589-845a3d9472bf?w=1200&h=630&fit=crop'
}: SEOProps) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "name": "Tas Ty Treats",
    "image": ogImage,
    "description": description,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Balantiyong Maon",
      "addressLocality": "Butuan City",
      "addressRegion": "Agusan del Norte",
      "addressCountry": "PH"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "8.9475",
      "longitude": "125.5406"
    },
    "url": canonicalUrl,
    "telephone": "+63-xxx-xxx-xxxx",
    "servesCuisine": ["Filipino", "Asian", "Street Food"],
    "priceRange": "₱₱",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "17:00",
        "closes": "00:00"
      }
    ],
    "hasMenu": {
      "@type": "Menu",
      "hasMenuSection": [
        {
          "@type": "MenuSection",
          "name": "Burgers",
          "hasMenuItem": [
            {
              "@type": "MenuItem",
              "name": "Buy 1 Take 1 Burger",
              "description": "Two juicy, flame-grilled burgers",
              "offers": {
                "@type": "Offer",
                "price": "85",
                "priceCurrency": "PHP"
              }
            }
          ]
        },
        {
          "@type": "MenuSection",
          "name": "Drinks",
          "hasMenuItem": [
            {
              "@type": "MenuItem",
              "name": "Nutella Milktea",
              "description": "Rich and creamy Nutella-flavored milk tea",
              "offers": {
                "@type": "Offer",
                "price": "65",
                "priceCurrency": "PHP"
              }
            }
          ]
        }
      ]
    },
    "acceptsReservations": "False"
  };

  return (
    <Helmet>
      {/* Viewport */}
      <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0" />
      
      {/* Theme Color */}
      <meta name="theme-color" content="#F97316" />
      <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="mobile-web-app-capable" content="yes" />
      
      {/* Favicon */}
      <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='0.9em' font-size='90'>🍔</text></svg>" />
      <link rel="apple-touch-icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='0.9em' font-size='90'>🍔</text></svg>" />
      
      {/* Primary Meta Tags */}
      <title>{title}</title>
      <meta name="title" content={title} />
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content="Tas Ty Treats" />
      <meta property="og:locale" content="en_PH" />
      
      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={canonicalUrl} />
      <meta property="twitter:title" content={title} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={ogImage} />
      
      {/* Additional SEO Tags */}
      <meta name="keywords" content="Tas Ty Treats Butuan City, Buy 1 Take 1 Burger Butuan, Affordable Milktea in Butuan, Late night food Butuan City, Butuan street food, delivery Butuan, Balantiyong Maon food, barkada food Butuan" />
      <meta name="author" content="Tas Ty Treats" />
      <meta name="robots" content="index, follow" />
      <meta name="language" content="English" />
      <meta name="revisit-after" content="7 days" />
      
      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
    </Helmet>
  );
}