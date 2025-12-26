import { Link } from 'react-router-dom';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-auto">
      {/* Back to top */}
      <button
        onClick={scrollToTop}
        className="w-full bg-amazon-navy-light hover:bg-amazon-navy text-primary-foreground py-3 text-sm font-medium transition-colors"
      >
        Back to top
      </button>

      {/* Main Footer */}
      <div className="bg-primary text-primary-foreground">
        <div className="container py-10 px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h4 className="font-bold mb-4">Get to Know Us</h4>
              <ul className="space-y-2 text-sm text-primary-foreground/80">
                <li><Link to="/about" className="hover:underline">About Us</Link></li>
                <li><Link to="/careers" className="hover:underline">Careers</Link></li>
                <li><Link to="/press" className="hover:underline">Press Releases</Link></li>
                <li><Link to="/sustainability" className="hover:underline">Sustainability</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Make Money with Us</h4>
              <ul className="space-y-2 text-sm text-primary-foreground/80">
                <li><Link to="/sell" className="hover:underline">Sell products</Link></li>
                <li><Link to="/affiliate" className="hover:underline">Become an Affiliate</Link></li>
                <li><Link to="/advertise" className="hover:underline">Advertise Your Products</Link></li>
                <li><Link to="/publish" className="hover:underline">Self-Publish with Us</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Payment Products</h4>
              <ul className="space-y-2 text-sm text-primary-foreground/80">
                <li><Link to="/gift-cards" className="hover:underline">Shop with Points</Link></li>
                <li><Link to="/reload" className="hover:underline">Reload Your Balance</Link></li>
                <li><Link to="/currency" className="hover:underline">Currency Converter</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Let Us Help You</h4>
              <ul className="space-y-2 text-sm text-primary-foreground/80">
                <li><Link to="/account" className="hover:underline">Your Account</Link></li>
                <li><Link to="/orders" className="hover:underline">Your Orders</Link></li>
                <li><Link to="/shipping" className="hover:underline">Shipping Rates & Policies</Link></li>
                <li><Link to="/returns" className="hover:underline">Returns & Replacements</Link></li>
                <li><Link to="/help" className="hover:underline">Help</Link></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-primary-foreground/20">
          <div className="container py-6 px-4">
            <div className="flex flex-col md:flex-row items-center justify-center gap-4">
              <Link to="/" className="text-2xl font-bold tracking-tight">
                Ama<span className="text-accent">zon</span>
              </Link>
            </div>
            <p className="text-center text-xs text-primary-foreground/60 mt-4">
              © {new Date().getFullYear()} Amazon Clone. All rights reserved. This is a demo project.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
