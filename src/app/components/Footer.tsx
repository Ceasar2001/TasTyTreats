import { FiFacebook, FiMapPin, FiClock, FiHeart } from 'react-icons/fi';
import { MdRestaurantMenu } from 'react-icons/md';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Menu', href: '#menu' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' }
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 text-2xl font-bold mb-4">
              <MdRestaurantMenu className="text-3xl text-orange-500" />
              <span>
                Tas Ty <span className="text-orange-500">Treats</span>
              </span>
            </div>
            <p className="text-gray-400 mb-4">
              Your go-to spot for fresh, affordable, and delicious treats in Butuan City. 
              Serving happiness one meal at a time!
            </p>
            <a
              href="https://web.facebook.com/carmen.peanuts.5"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-orange-500 hover:text-orange-400 transition-colors"
            >
              <FiFacebook className="text-xl" />
              <span>Follow us on Facebook</span>
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <nav className="space-y-2">
              {quickLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.href);
                  }}
                  className="block text-gray-400 hover:text-orange-500 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Contact Us</h3>
            <div className="space-y-3 text-gray-400">
              <div className="flex items-start gap-2">
                <FiMapPin className="text-orange-500 mt-1 flex-shrink-0" />
                <address className="not-italic">
                  Balantiyong Maon<br />
                  Butuan City, Philippines
                </address>
              </div>
              <div className="flex items-start gap-2">
                <FiClock className="text-orange-500 mt-1 flex-shrink-0" />
                <div>
                  Mon - Sat: 5:00 PM - 12:00 AM<br />
                  Sunday: Closed
                </div>
              </div>
            </div>
          </div>

          {/* Service Options */}
          <div>
            <h3 className="text-xl font-bold mb-4">Services</h3>
            <div className="space-y-2 text-gray-400">
              <div>✓ Dine-in</div>
              <div>✓ Takeout</div>
              <div>✓ Delivery (until 12 midnight)</div>
              <div className="mt-4 text-orange-500 font-semibold">
                🚚 Free delivery for orders over ₱200
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400 text-sm">
            <p>
              © {currentYear} Tas Ty Treats. All rights reserved.
            </p>
            <p className="flex items-center gap-1">
              Designed with <FiHeart className="text-red-500" /> for Tas Ty Treats
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
