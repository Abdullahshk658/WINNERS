import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Search, ArrowRight } from 'lucide-react';
import { Product } from '../types';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onProductClick: (product: Product) => void;
}

export default function SearchOverlay({ isOpen, onClose, products, onProductClick }: SearchOverlayProps) {
  if (!isOpen) return null;

  const [query, setQuery] = useState('');

  const suggestedKeywords = [
    'Bouclé Lounge Chair',
    'Ceramic Vase',
    'Nordic Pendant Dome',
    'Belgian Linen Bedding',
  ];

  const matchedProducts = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.categories.some((c) => c.toLowerCase().includes(q))
    );
  }, [query, products]);

  const handleKeywordClick = (keyword: string) => {
    setQuery(keyword);
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-white/95 backdrop-blur-md p-6 md:p-12 overflow-y-auto">
      {/* Top Bar with Close button */}
      <div className="flex justify-end max-w-7xl mx-auto w-full">
        <button
          onClick={onClose}
          className="p-3 rounded-full text-neutral-400 hover:text-black hover:bg-neutral-100 transition-colors"
          aria-label="Close Search"
        >
          <X className="h-6 w-6" />
        </button>
      </div>

      {/* Main search Container */}
      <div className="flex-1 flex flex-col items-center justify-start mt-10 md:mt-16 max-w-3xl mx-auto w-full">
        {/* Head */}
        <div className="text-center w-full">
          <span className="text-[10px] font-bold tracking-[0.25em] text-neutral-400 uppercase">Interactive Search</span>
          <h2 className="mt-2 text-2xl font-light tracking-[0.06em] text-neutral-900 font-sans uppercase">
            Search Our Catalog
          </h2>
        </div>

        {/* Big Search Input bar */}
        <div className="w-full mt-10 relative border-b border-neutral-300 py-3 focus-within:border-black transition-colors">
          <input
            autoFocus
            type="text"
            placeholder="Type search queries here..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full text-lg sm:text-2xl text-center font-light placeholder-neutral-300 focus:outline-none bg-transparent pr-12 text-neutral-900"
          />
          <Search className="absolute right-3 top-4 h-6 w-6 text-neutral-400 pointer-events-none" />
        </div>

        {/* Suggested Keywords tags */}
        <div className="mt-8 text-center">
          <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block mb-3">
            Suggested Queries
          </span>
          <div className="flex flex-wrap justify-center gap-2">
            {suggestedKeywords.map((kw) => (
              <button
                key={kw}
                onClick={() => handleKeywordClick(kw)}
                className="text-xs font-semibold uppercase tracking-wider text-neutral-600 hover:text-black border border-neutral-200 hover:border-black rounded-full px-4 py-1.5 bg-white shadow-xs transition-colors"
              >
                {kw}
              </button>
            ))}
          </div>
        </div>

        {/* Results Stream area */}
        <div className="w-full mt-12 mb-16 text-left">
          {query.trim() !== '' && (
            <div className="flex items-center justify-between pb-3 border-b border-neutral-100 mb-6">
              <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">
                Search Results ({matchedProducts.length})
              </span>
              {matchedProducts.length > 0 && (
                <span className="text-xs font-semibold text-emerald-800 uppercase tracking-wider">
                  Matched Catalog Items
                </span>
              )}
            </div>
          )}

          <div className="space-y-4">
            {matchedProducts.length > 0 ? (
              matchedProducts.map((p) => (
                <div
                  key={p.id}
                  onClick={() => {
                    onProductClick(p);
                    onClose();
                  }}
                  className="flex items-center space-x-4 p-3 rounded-sm hover:bg-neutral-50 cursor-pointer border border-neutral-100 group transition-colors"
                >
                  <img
                    src={p.images[0]?.src || 'https://picsum.photos/seed/p/150/150'}
                    alt={p.images[0]?.alt || p.name}
                    className="h-16 w-16 object-cover rounded-sm border border-neutral-150"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="text-[9px] font-mono uppercase text-neutral-400">
                      {p.categories.join(', ')}
                    </span>
                    <h3 className="text-xs font-bold text-neutral-900 uppercase tracking-wide truncate group-hover:text-neutral-600">
                      {p.name}
                    </h3>
                    <p className="text-xs font-mono font-bold text-neutral-900 mt-1">
                      PKR {p.price.toFixed(2)}
                    </p>
                  </div>
                  <div className="opacity-0 group-hover:opacity-100 transition-all p-1.5 bg-black text-white rounded-full">
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              ))
            ) : query.trim() !== '' ? (
              <div className="text-center py-12 border border-dashed border-neutral-200 bg-neutral-50 rounded-sm">
                <span className="text-xs text-neutral-500 font-medium">
                  No matching products found. Try typing a different keyword or searching a custom category.
                </span>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
