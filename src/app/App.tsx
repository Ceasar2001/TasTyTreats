import { HelmetProvider } from 'react-helmet-async';
import { SEO } from './components/SEO';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Menu } from './components/Menu';
import { Gallery } from './components/Gallery';
import { Location } from './components/Location';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { FloatingOrderButton } from './components/FloatingOrderButton';

export default function App() {
  return (
    <HelmetProvider>
      <SEO />
      <div className="min-h-screen bg-white">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Menu />
          <Gallery />
          <Location />
        </main>
        <Footer />
        <ScrollToTop />
        <FloatingOrderButton />
      </div>
    </HelmetProvider>
  );
}
