import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SlidersHorizontal, ArrowUpDown, Search, RotateCcw, LayoutGrid, Grid3X3 } from 'lucide-react';
import { Product } from '../types';
import ProductCard from './ProductCard';

interface ProductGridProps {
  products: Product[];
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onAddToWishlist: (product: Product) => void;
  wishlistIds: string[];
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  searchOpen?: boolean;
}

export default function ProductGrid({
  products,
  onProductClick,
  onAddToCart,
  onAddToWishlist,
  wishlistIds,
  selectedCategory,
  setSelectedCategory,
  searchOpen = false,
}: ProductGridProps) {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<number>(1000);
  const [sortBy, setSortBy] = useState<string>('default');
  const [showFilters, setShowFilters] = useState<boolean>(true);
  const [gridCols, setGridCols] = useState<3 | 4>(4);

  // Dynamic Categories extracted from product feeds with custom prioritized ordering
  const categories = useMemo(() => {
    const list = new Set<string>();
    products.forEach(p => p.categories.forEach(c => list.add(c)));
    
    // Custom sort order to prioritize Dry-Fit Apparel first, then Shoes
    const sortedList = Array.from(list).sort((a, b) => {
      const priority: Record<string, number> = {
        'Dry-Fit Apparel': 1,
        'Shoes': 2,
        'New Drops': 3
      };
      const aPri = priority[a] || 99;
      const bPri = priority[b] || 99;
      if (aPri !== bPri) return aPri - bPri;
      return a.localeCompare(b);
    });

    return ["All", ...sortedList];
  }, [products]);

  // Determine Max Price from actual list
  const absoluteMaxPrice = useMemo(() => {
    if (products.length === 0) return 1000;
    return Math.max(...products.map(p => p.price));
  }, [products]);

  // Auto reset max price range slider if items update
  useEffect(() => {
    setMaxPrice(absoluteMaxPrice);
  }, [absoluteMaxPrice]);

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Category Filter
    if (selectedCategory !== "All") {
      result = result.filter(p =>
        p.categories.some(c => c.toLowerCase() === selectedCategory.toLowerCase())
      );
    }

    // Search query Filter
    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.categories.some(c => c.toLowerCase().includes(query))
      );
    }

    // Price Filter
    result = result.filter(p => p.price <= maxPrice);

    // Sorting
    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [products, selectedCategory, searchQuery, maxPrice, sortBy]);

  const resetFilters = () => {
    setSelectedCategory("All");
    setSearchQuery('');
    setMaxPrice(absoluteMaxPrice);
    setSortBy('default');
  };

  return (
    <section className="py-16 px-6 md:px-12 bg-white" id="shop-section">
      <div className="mx-auto max-w-7xl">
        {/* Category Pill Navigation - Sportive styling */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 border-b border-neutral-150 pb-8 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`text-[10px] font-black tracking-widest uppercase px-5 py-2.5 transition-all duration-300 rounded-none border cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-neutral-950 text-[#ccff00] border-neutral-950 shadow-[0_4px_12px_rgba(204,255,0,0.15)]'
                  : 'text-neutral-500 border-neutral-200 bg-neutral-50/40 hover:text-black hover:border-neutral-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Toolbar (Filters / Grid Toggle) */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-8 p-4 bg-neutral-50/50 rounded-none border border-neutral-100/80">
          {/* Left Buttons: Filter toggle, Reset */}
          <div className="flex flex-wrap items-center gap-3 text-left">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center space-x-2 text-[10px] font-bold uppercase tracking-widest border border-neutral-200 bg-white py-2 px-4 rounded-none transition-colors hover:bg-neutral-50 cursor-pointer ${
                showFilters ? 'bg-neutral-100 border-neutral-300 text-black' : 'text-neutral-600'
              }`}
            >
              <SlidersHorizontal className="h-4 w-4 text-neutral-600" />
              <span>Filters {showFilters ? '(Hide)' : '(Show)'}</span>
            </button>

            {(selectedCategory !== "All" || searchQuery !== "" || maxPrice < absoluteMaxPrice || sortBy !== "default") && (
              <button
                onClick={resetFilters}
                className="flex items-center space-x-2 text-[10px] font-bold text-red-700 uppercase tracking-widest bg-red-50 hover:bg-red-100 border border-red-200 py-2 px-4 rounded-none transition-colors cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Reset</span>
              </button>
            )}
          </div>

          {/* Right Controls: Search, Sort, Grid Layout */}
          <div className="flex flex-wrap items-center gap-4">
            {/* Embedded Search */}
            <div className="relative flex items-center min-w-[200px] flex-1 sm:flex-initial">
              <input
                type="text"
                placeholder="Search collection..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white text-xs border border-neutral-200 rounded-none py-2 pl-9 pr-4 focus:outline-none focus:ring-1 focus:ring-neutral-900"
              />
              <Search className="absolute left-3 h-3.5 w-3.5 text-neutral-400 pointer-events-none" />
            </div>

            {/* Sort Select */}
            <div className="relative flex items-center bg-white border border-neutral-200 rounded-none py-1.5 px-3">
              <ArrowUpDown className="h-3.5 w-3.5 text-neutral-400 mr-2 pointer-events-none" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-xs bg-transparent focus:outline-none text-neutral-700 font-bold cursor-pointer py-0.5"
              >
                <option value="default">Default Sorting</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Average Rating</option>
              </select>
            </div>

            {/* Layout Toggle */}
            <div className="hidden lg:flex items-center border border-neutral-200 bg-white rounded-none p-1">
              <button
                onClick={() => setGridCols(3)}
                className={`p-1.5 rounded-none transition-colors cursor-pointer ${
                  gridCols === 3 ? 'bg-neutral-100 text-black' : 'text-neutral-400 hover:text-black'
                }`}
                title="3 Columns Layout"
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                onClick={() => setGridCols(4)}
                className={`p-1.5 rounded-none transition-colors cursor-pointer ${
                  gridCols === 4 ? 'bg-neutral-100 text-black' : 'text-neutral-400 hover:text-black'
                }`}
                title="4 Columns Layout"
              >
                <Grid3X3 className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic Sidebar Filters Panel */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mb-8 border border-neutral-200 rounded-none bg-neutral-50/20 shadow-xs"
            >
              <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* 1. Price slider with neon lime accent */}
                <div className="flex flex-col text-left">
                  <h4 className="text-xs font-black tracking-widest text-neutral-800 uppercase mb-3">Filter by Price</h4>
                  <input
                    type="range"
                    min="10"
                    max={absoluteMaxPrice}
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full cursor-pointer h-1.5 bg-neutral-200 rounded-none appearance-none accent-neutral-900"
                  />
                  <div className="flex items-center justify-between mt-2.5 text-xs text-neutral-500 font-mono">
                    <span>Min: PKR 1,000</span>
                    <span className="font-extrabold text-neutral-900">Max: PKR {maxPrice.toFixed(2)}</span>
                  </div>
                </div>

                {/* 2. Stock statuses info */}
                <div className="flex flex-col text-left">
                  <h4 className="text-xs font-black tracking-widest text-neutral-800 uppercase mb-3">Availability Details</h4>
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center justify-between text-neutral-600">
                      <span>Available Items:</span>
                      <span className="font-bold text-emerald-600">
                        {products.filter(p => p.stock_status === 'instock').length} Synced In-Stock
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-neutral-600">
                      <span>Sold Out Items:</span>
                      <span className="font-bold text-neutral-400">
                        {products.filter(p => p.stock_status === 'outofstock').length} Items
                      </span>
                    </div>
                  </div>
                </div>

                {/* 3. WooCommerce Sync context */}
                <div className="flex flex-col text-left justify-center border-l border-neutral-200 pl-0 md:pl-8">
                  <span className="text-[10px] font-black text-neutral-400 uppercase tracking-widest">WINNERS Digital Catalog</span>
                  <p className="text-xs text-neutral-500 mt-1.5 leading-relaxed font-medium">
                    Showing <span className="font-bold text-neutral-900">{filteredProducts.length}</span> of{' '}
                    <span className="font-bold text-neutral-900">{products.length}</span> active sports listings in{' '}
                    <span className="font-bold text-black bg-[#ccff00] px-1.5 py-0.5">"{selectedCategory}"</span>.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <motion.div
            layout
            className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 ${
              gridCols === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
            } gap-y-12 gap-x-6`}
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                >
                  <ProductCard
                    product={product}
                    onProductClick={onProductClick}
                    onAddToCart={onAddToCart}
                    onAddToWishlist={onAddToWishlist}
                    isWishlisted={wishlistIds.includes(String(product.id))}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="text-center py-20 border border-dashed border-neutral-200 rounded-none bg-neutral-50">
            <h3 className="text-xs font-bold tracking-widest text-neutral-800 uppercase">No Products Found</h3>
            <p className="text-xs text-neutral-500 mt-2 max-w-sm mx-auto leading-relaxed">
              No products match your current filters. Try resetting search, or raising your price filters.
            </p>
            <button
              onClick={resetFilters}
              className="mt-6 bg-neutral-900 text-white text-[10px] font-bold tracking-widest uppercase px-6 py-2.5 hover:bg-black rounded-none transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
