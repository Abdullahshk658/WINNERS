import React, { useState } from 'react';
import { Mail, Instagram, Twitter, ArrowRight, Heart, ShieldCheck } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <footer className="bg-neutral-950 text-white border-t border-neutral-900 pt-20 pb-12 text-left px-6 md:px-12" id="footer-section">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-neutral-900">
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-4 space-y-5">
            <Logo theme="dark" size="md" showSlogan={true} />
            <p className="text-xs text-neutral-400 leading-relaxed max-w-sm">
              Elite, high-performance, and ultra-responsive athletic storefront. Engineered with advanced fabrics, zero-chafe seams, carbon energy-returning plates, and dynamic thermoregulating tech.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="text-neutral-400 hover:text-[#ccff00] transition-colors"
                aria-label="Instagram Link"
              >
                <Instagram className="h-4.5 w-4.5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="text-neutral-400 hover:text-[#ccff00] transition-colors"
                aria-label="Twitter Link"
              >
                <Twitter className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          {/* Col 2: Shop Links */}
          <div className="lg:col-span-2.5 space-y-4 md:col-span-1">
            <h4 className="text-[10px] font-black text-neutral-400 uppercase tracking-[0.2em]">COLLECTIONS</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a href="#shop-section" className="text-neutral-400 hover:text-[#ccff00] transition-colors uppercase font-bold tracking-wider">
                  Shop All
                </a>
              </li>
              <li>
                <a href="#shop-section" className="text-neutral-400 hover:text-[#ccff00] transition-colors uppercase font-bold tracking-wider">
                  Shoes
                </a>
              </li>
              <li>
                <a href="#shop-section" className="text-neutral-400 hover:text-[#ccff00] transition-colors uppercase font-bold tracking-wider">
                  Dry-Fit Apparel
                </a>
              </li>
              <li>
                <a href="#shop-section" className="text-neutral-400 hover:text-[#ccff00] transition-colors uppercase font-bold tracking-wider">
                  New Drops
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Sync Info */}
          <div className="lg:col-span-2.5 space-y-4 md:col-span-1">
            <h4 className="text-[10px] font-black text-neutral-400 uppercase tracking-[0.2em]">WooCommerce Integration</h4>
            <ul className="space-y-2.5 text-xs text-neutral-400 font-semibold">
              <li className="flex items-center space-x-2">
                <div className="h-1.5 w-1.5 rounded-none bg-[#ccff00]" />
                <span>REST API v3 Standard</span>
              </li>
              <li className="flex items-center space-x-2">
                <div className="h-1.5 w-1.5 rounded-none bg-[#ccff00]" />
                <span>Basic Auth Proxy Tunnel</span>
              </li>
              <li className="flex items-center space-x-2">
                <div className="h-1.5 w-1.5 rounded-none bg-[#ccff00]" />
                <span>Order Placement Webhook</span>
              </li>
              <li className="flex items-center space-x-2">
                <div className="h-1.5 w-1.5 rounded-none bg-[#ccff00]" />
                <span>Full CORS Bypass Tunnel</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-[10px] font-black text-neutral-400 uppercase tracking-[0.2em]">NEWSLETTER</h4>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Subscribe to get elite special discounts, drop updates, and exclusive collection previews.
            </p>

            <form onSubmit={handleSubscribe} className="flex flex-col space-y-2">
              <div className="flex border-b border-neutral-700 py-1.5 focus-within:border-[#ccff00] transition-colors">
                <input
                  type="email"
                  required
                  placeholder="Your Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-transparent text-xs text-white placeholder-neutral-500 focus:outline-none"
                />
                <button type="submit" className="text-[#ccff00] hover:text-white transition-colors cursor-pointer" aria-label="Subscribe email">
                  <ArrowRight className="h-4.5 w-4.5" />
                </button>
              </div>

              {subscribed && (
                <span className="text-[10px] font-bold text-[#ccff00] block mt-1.5 uppercase tracking-wider">
                  Subscribed successfully! Welcome to the elite.
                </span>
              )}
            </form>
          </div>
        </div>

        {/* Bottom copyright & sync indicator */}
        <div className="pt-12 flex flex-col md:flex-row justify-between items-center text-xs text-neutral-500 font-bold space-y-4 md:space-y-0 uppercase tracking-widest">
          <div>
            <p>&copy; {new Date().getFullYear()} WINNERS. Premium Athletic Performance Wear.</p>
          </div>

          <div className="flex items-center space-x-2.5 text-[10px] uppercase font-mono">
            <ShieldCheck className="h-4.5 w-4.5 text-[#ccff00]" />
            <span>Secure TLS WooCommerce Proxied Client</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
