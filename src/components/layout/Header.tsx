import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, Menu, MapPin, ChevronDown, User, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useCartStore } from '@/stores/cartStore';
import { categories } from '@/data/products';
import { cn } from '@/lib/utils';

export function Header() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const navigate = useNavigate();
  const cartItems = useCartStore((state) => state.getTotalItems());

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <header className="sticky top-0 z-50">
      {/* Main Header */}
      <div className="bg-primary text-primary-foreground">
        <div className="container flex items-center gap-2 md:gap-4 py-2 px-2 md:px-4">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center gap-1 py-1 px-2 hover:outline hover:outline-1 hover:outline-primary-foreground rounded">
            <span className="text-xl md:text-2xl font-bold tracking-tight">
              Ama<span className="text-accent">zon</span>
            </span>
          </Link>

          {/* Delivery Location - Hidden on mobile */}
          <button className="hidden lg:flex items-center gap-1 py-1 px-2 hover:outline hover:outline-1 hover:outline-primary-foreground rounded text-sm">
            <MapPin className="h-5 w-5 text-primary-foreground/70" />
            <div className="flex flex-col items-start">
              <span className="text-xs text-primary-foreground/70">Deliver to</span>
              <span className="font-bold">Select location</span>
            </div>
          </button>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex-1 flex">
            <div className="flex w-full rounded-md overflow-hidden focus-within:ring-2 focus-within:ring-amazon-orange">
              <select 
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="hidden md:block bg-secondary text-secondary-foreground px-2 text-sm border-r border-border focus:outline-none cursor-pointer"
              >
                <option value="All">All</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
              <Input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 rounded-none border-0 bg-card text-card-foreground placeholder:text-muted-foreground h-10 focus-visible:ring-0"
              />
              <Button 
                type="submit"
                className="rounded-none bg-amazon-orange hover:bg-amazon-orange-hover text-primary px-4"
              >
                <Search className="h-5 w-5" />
              </Button>
            </div>
          </form>

          {/* Account & Lists - Hidden on mobile */}
          <Link 
            to="/account"
            className="hidden md:flex items-center gap-1 py-1 px-2 hover:outline hover:outline-1 hover:outline-primary-foreground rounded"
          >
            <div className="flex flex-col items-start text-sm">
              <span className="text-xs text-primary-foreground/70">Hello, sign in</span>
              <span className="font-bold flex items-center">
                Account & Lists <ChevronDown className="h-3 w-3 ml-1" />
              </span>
            </div>
          </Link>

          {/* Orders - Hidden on mobile */}
          <Link 
            to="/orders"
            className="hidden md:flex flex-col items-start py-1 px-2 hover:outline hover:outline-1 hover:outline-primary-foreground rounded text-sm"
          >
            <span className="text-xs text-primary-foreground/70">Returns</span>
            <span className="font-bold">& Orders</span>
          </Link>

          {/* Wishlist */}
          <Link
            to="/wishlist"
            className="hidden sm:flex items-center py-1 px-2 hover:outline hover:outline-1 hover:outline-primary-foreground rounded"
          >
            <Heart className="h-6 w-6" />
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            className="flex items-center py-1 px-2 hover:outline hover:outline-1 hover:outline-primary-foreground rounded relative"
          >
            <div className="relative">
              <ShoppingCart className="h-7 w-7" />
              <span className="absolute -top-1 -right-1 bg-amazon-orange text-primary font-bold text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {cartItems}
              </span>
            </div>
            <span className="hidden md:inline font-bold ml-1">Cart</span>
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 hover:outline hover:outline-1 hover:outline-primary-foreground rounded"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>

        {/* Secondary Nav */}
        <nav className="bg-amazon-navy-light">
          <div className="container flex items-center gap-1 px-2 md:px-4 py-1 overflow-x-auto scrollbar-hide">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="hidden md:flex items-center gap-1 py-1 px-2 hover:outline hover:outline-1 hover:outline-primary-foreground rounded text-sm font-bold whitespace-nowrap"
            >
              <Menu className="h-5 w-5" />
              All
            </button>
            {['Today\'s Deals', 'Customer Service', 'Gift Cards', 'Sell'].map((item) => (
              <Link
                key={item}
                to={`/${item.toLowerCase().replace(/['\s]/g, '-')}`}
                className="py-1 px-2 hover:outline hover:outline-1 hover:outline-primary-foreground rounded text-sm whitespace-nowrap"
              >
                {item}
              </Link>
            ))}
            <span className="py-1 px-2 text-sm whitespace-nowrap text-amazon-yellow font-bold">
              Shop Holiday Deals
            </span>
          </div>
        </nav>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-foreground z-40"
              onClick={() => setIsMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed left-0 top-0 bottom-0 w-80 max-w-[85vw] bg-card z-50 overflow-y-auto"
            >
              <div className="bg-primary text-primary-foreground p-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
                  <User className="h-6 w-6 text-secondary-foreground" />
                </div>
                <span className="font-bold text-lg">Hello, Sign in</span>
              </div>
              
              <div className="p-4">
                <h3 className="font-bold text-lg mb-3">Shop by Category</h3>
                {categories.map((category) => (
                  <Link
                    key={category.id}
                    to={`/category/${category.id}`}
                    className="block py-2 px-3 hover:bg-muted rounded-md transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {category.name}
                  </Link>
                ))}
              </div>
              
              <div className="border-t border-border p-4">
                <h3 className="font-bold text-lg mb-3">Help & Settings</h3>
                <Link to="/account" className="block py-2 px-3 hover:bg-muted rounded-md transition-colors" onClick={() => setIsMenuOpen(false)}>
                  Your Account
                </Link>
                <Link to="/orders" className="block py-2 px-3 hover:bg-muted rounded-md transition-colors" onClick={() => setIsMenuOpen(false)}>
                  Your Orders
                </Link>
                <Link to="/wishlist" className="block py-2 px-3 hover:bg-muted rounded-md transition-colors" onClick={() => setIsMenuOpen(false)}>
                  Your Wishlist
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
