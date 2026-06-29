import { useState } from 'react';
import { Search, ShoppingBag, Heart, ShieldAlert, CheckCircle, RefreshCw, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Logo from './Logo';

interface HeaderProps {
  cartCount: number;
  wishlistCount: number;
  onCartToggle: () => void;
  onWishlistToggle: () => void;
  onSearchToggle: () => void;
  onHubToggle: () => void;
  activeSection: string;
  setActiveSection: (section: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  wcConnected: boolean;
  wcSimulated: boolean;
}

export default function Header({
  cartCount,
  wishlistCount,
  onCartToggle,
  onWishlistToggle,
  onSearchToggle,
  onHubToggle,
  activeSection,
  setActiveSection,
  selectedCategory,
  setSelectedCategory,
  wcConnected,
  wcSimulated,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Replacement navigation links: "Shop All", "Dry-Fit Apparel", "Shoes", "New Drops"
  const navItems = [
    { id: 'All', label: 'Shop All' },
    { id: 'Dry-Fit Apparel', label: 'Dry-Fit Apparel' },
    { id: 'Shoes', label: 'Shoes' },
    { id: 'New Drops', label: 'New Drops' },
  ];

  const handleNavClick = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setActiveSection('shop');
    setMobileMenuOpen(false);

    // Smooth scroll to product list grid
    setTimeout(() => {
      const el = document.getElementById('shop-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-neutral-100 bg-white/90 backdrop-blur-md transition-all">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-12">
          
          {/* Left: Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => {
              const isActive = activeSection === 'shop' && selectedCategory === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative py-2 text-xs font-semibold tracking-widest uppercase transition-colors duration-200 hover:text-black ${
                    isActive ? 'text-black' : 'text-neutral-400'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 h-[2px] w-full bg-[#ccff00]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Left: Mobile Hamburger Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 text-neutral-700 hover:text-black transition-colors"
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6 stroke-[1.8]" />
            </button>
          </div>

          {/* Center: Brand Logo */}
          <div className="flex flex-col items-center justify-center">
            <button
              onClick={() => handleNavClick('All')}
              className="hover:opacity-85 transition-opacity"
            >
              <Logo size="md" showSlogan={true} />
            </button>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center space-x-4 sm:space-x-6">
            {/* WooCommerce Status Badge */}
            <button
              onClick={onHubToggle}
              className="flex items-center space-x-1.5 rounded-none border border-neutral-100 bg-neutral-50/50 py-1.5 px-3 hover:bg-neutral-100 transition-colors"
            >
              {wcConnected && !wcSimulated ? (
                <>
                  <CheckCircle className="h-3.5 w-3.5 text-emerald-600 animate-pulse" />
                  <span className="hidden sm:inline text-[9px] font-bold tracking-wider uppercase text-emerald-800">
                    Live Sync
                  </span>
                </>
              ) : wcConnected && wcSimulated ? (
                <>
                  <RefreshCw className="h-3.5 w-3.5 text-amber-500" />
                  <span className="hidden sm:inline text-[9px] font-bold tracking-wider uppercase text-amber-800">
                    Demo Sync
                  </span>
                </>
              ) : (
                <>
                  <ShieldAlert className="h-3.5 w-3.5 text-neutral-400" />
                  <span className="hidden sm:inline text-[9px] font-bold tracking-wider uppercase text-neutral-500">
                    Offline
                  </span>
                </>
              )}
            </button>

            {/* Search Trigger */}
            <button
              onClick={onSearchToggle}
              className="text-neutral-700 hover:text-black transition-colors p-1"
              aria-label="Search Catalog"
            >
              <Search className="h-4.5 w-4.5 stroke-[1.5]" />
            </button>

            {/* Wishlist Trigger */}
            <button
              onClick={onWishlistToggle}
              className="relative text-neutral-700 hover:text-black transition-colors p-1"
              aria-label="Wishlist"
            >
              <Heart className="h-4.5 w-4.5 stroke-[1.5]" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-none bg-[#ccff00] text-[9px] font-black text-black">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Trigger */}
            <button
              onClick={onCartToggle}
              className="relative text-neutral-700 hover:text-black transition-colors p-1"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="h-4.5 w-4.5 stroke-[1.5]" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-none bg-[#ccff00] text-[9px] font-black text-black">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Sleek sliding hamburger menu overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 flex">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            />

            {/* Panel */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', ease: 'easeInOut', duration: 0.3 }}
              className="relative w-4/5 max-w-sm bg-white h-full shadow-2xl flex flex-col justify-between z-10 p-6"
            >
              <div>
                {/* Mobile Header Logo & Close */}
                <div className="flex items-center justify-between pb-6 border-b border-neutral-100 mb-8">
                  <div className="text-left">
                    <Logo size="sm" showSlogan={true} />
                  </div>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 text-neutral-500 hover:text-black hover:bg-neutral-50 transition-colors border border-neutral-200"
                    aria-label="Close menu"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Mobile Menu Links */}
                <nav className="flex flex-col space-y-5 text-left">
                  {navItems.map((item, idx) => {
                    const isActive = activeSection === 'shop' && selectedCategory === item.id;
                    return (
                      <motion.button
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        key={item.id}
                        onClick={() => handleNavClick(item.id)}
                        className={`text-sm font-bold uppercase tracking-widest py-2.5 px-3 border-l-2 transition-all flex items-center justify-between ${
                          isActive
                            ? 'border-[#ccff00] text-black bg-neutral-50'
                            : 'border-transparent text-neutral-500 hover:text-black hover:bg-neutral-50/50'
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive && <span className="h-2 w-2 rounded-full bg-[#ccff00]" />}
                      </motion.button>
                    );
                  })}
                </nav>
              </div>

              {/* Mobile Menu Footer Info */}
              <div className="border-t border-neutral-100 pt-6 mt-auto">
                <p className="text-[10px] text-neutral-400 uppercase tracking-widest mb-4">CONNECT LIVE STORE</p>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setActiveSection('integration');
                  }}
                  className="w-full bg-neutral-900 hover:bg-neutral-800 text-[#ccff00] text-xs font-bold tracking-widest uppercase py-3.5 transition-colors border border-neutral-800"
                >
                  WooCommerce Hub
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
