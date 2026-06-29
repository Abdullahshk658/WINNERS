import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, X, ArrowRight, ShoppingCart } from 'lucide-react';
import { Product } from '../types';

interface Hotspot {
  id: string;
  x: number; // percentage from left
  y: number; // percentage from top
  productId: string;
  name: string;
  price: number;
}

const hotspots: Hotspot[] = [
  {
    id: "h1",
    x: 48,
    y: 35,
    productId: "3", // AeroDry Tech Training Tee
    name: "AeroDry Tech Training Tee",
    price: 65
  },
  {
    id: "h2",
    x: 52,
    y: 85,
    productId: "2", // Apex Knit Trainer V2
    name: "Apex Knit Trainer V2",
    price: 140
  },
  {
    id: "h3",
    x: 58,
    y: 60,
    productId: "4", // Vapor Knit Training Jogger
    name: "Vapor Knit Training Jogger",
    price: 110
  }
];

interface LookbookProps {
  products: Product[];
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export default function Lookbook({ products, onProductClick, onAddToCart }: LookbookProps) {
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);

  // Helper to find the matched product
  const getProductForHotspot = (productId: string) => {
    return products.find(p => String(p.id) === productId);
  };

  return (
    <section className="bg-neutral-50 py-20 px-6 md:px-12" id="lookbook-section">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-14 text-center">
          <span className="text-[10px] font-bold tracking-[0.25em] text-[#ccff00] bg-neutral-950 px-3 py-1.5 inline-block uppercase">Interactive Athlete Fit</span>
          <h2 className="mt-4 text-3xl font-black tracking-tighter text-neutral-900 font-sans uppercase">SHOP THE ELITE COMBINATIONS</h2>
          <div className="mx-auto mt-3 h-[2px] w-12 bg-[#ccff00]" />
          <p className="mt-4 text-xs text-neutral-500 max-w-md mx-auto leading-relaxed">
            Tap the pulsing neon pins on our active training model to inspect, configure, and purchase individual apparel pieces and sneakers instantly.
          </p>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: The Lookbook Interactive Image Container */}
          <div className="lg:col-span-8 relative rounded-none overflow-hidden shadow-sm border border-neutral-100">
            <img
              src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=1600"
              alt="WINNERS Active Photoshoot Lookbook"
              className="w-full h-[65vh] object-cover object-center"
              referrerPolicy="no-referrer"
            />

            {/* Dark tint overlay */}
            <div className="absolute inset-0 bg-black/10 pointer-events-none" />

            {/* Hotspots Overlay */}
            {hotspots.map((spot) => {
              const matchedProduct = getProductForHotspot(spot.productId);
              const isActive = activeHotspot === spot.id;

              return (
                <div
                  key={spot.id}
                  style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
                >
                  {/* Pulsing Pin - Vivid Electric Lime Neon */}
                  <button
                    onClick={() => setActiveHotspot(isActive ? null : spot.id)}
                    className="relative flex h-8 w-8 items-center justify-center rounded-none bg-neutral-950 text-[#ccff00] shadow-xl border border-[#ccff00]/40 focus:outline-none transition-transform hover:scale-115 cursor-pointer"
                    aria-label={`Hotspot ${spot.name}`}
                  >
                    {isActive ? (
                      <X className="h-4 w-4 stroke-[2.5]" />
                    ) : (
                      <Plus className="h-4 w-4 stroke-[2.5] animate-pulse" />
                    )}
                    {/* Neon Ring Pulse Effect */}
                    <span className="absolute -inset-2.5 border border-[#ccff00] animate-ping opacity-60 pointer-events-none" />
                  </button>

                  {/* Hotspot Popover */}
                  <AnimatePresence>
                    {isActive && matchedProduct && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute bottom-11 left-1/2 -translate-x-1/2 z-30 w-56 rounded-none bg-white p-3 shadow-2xl border border-neutral-100"
                      >
                        {/* Little Arrow tail */}
                        <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 bg-white border-r border-b border-neutral-100" />

                        {/* Product Meta */}
                        <div className="flex items-center space-x-3 mb-2">
                          <img
                            src={matchedProduct.images[0].src}
                            alt={matchedProduct.images[0].alt}
                            className="h-12 w-12 rounded-none object-cover border border-neutral-100"
                            referrerPolicy="no-referrer"
                          />
                          <div className="min-w-0 flex-1 text-left">
                            <h4 className="text-xs font-semibold text-neutral-900 truncate tracking-wide uppercase">
                              {matchedProduct.name}
                            </h4>
                            <p className="text-[11px] font-bold text-neutral-900 mt-0.5">
                              PKR {matchedProduct.price.toFixed(2)}
                            </p>
                          </div>
                        </div>

                        {/* Action buttons */}
                        <div className="flex space-x-2 border-t border-neutral-50 pt-2 mt-2">
                          <button
                            onClick={() => onProductClick(matchedProduct)}
                            className="flex-1 text-[10px] font-bold tracking-wider uppercase bg-neutral-100 hover:bg-neutral-200 py-1.5 px-2 text-neutral-800 transition-colors rounded-none text-center"
                          >
                            Details
                          </button>
                          <button
                            onClick={() => {
                              onAddToCart(matchedProduct);
                              setActiveHotspot(null);
                            }}
                            className="bg-[#ccff00] hover:bg-neutral-900 hover:text-[#ccff00] text-black font-bold rounded-none py-1.5 px-2.5 transition-colors flex items-center justify-center border border-[#ccff00]"
                            aria-label="Add to cart"
                          >
                            <ShoppingCart className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right: Gallery list of products in the look */}
          <div className="lg:col-span-4 bg-white p-6 md:p-8 rounded-none border border-neutral-100 shadow-xs h-full flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-black tracking-widest text-neutral-900 uppercase text-left">Shop Active Set</h3>
              <p className="text-[10px] text-neutral-400 uppercase tracking-widest mt-1 text-left font-semibold">3 Active Engineered Pieces</p>
              <div className="h-[2px] w-12 bg-[#ccff00] my-4" />

              <div className="space-y-5 flex-1">
                {hotspots.map((spot) => {
                  const product = getProductForHotspot(spot.productId);
                  if (!product) return null;

                  return (
                    <div
                      key={spot.id}
                      className="flex items-center space-x-4 p-2 rounded-none hover:bg-neutral-50 transition-colors group cursor-pointer border border-transparent hover:border-neutral-100"
                      onClick={() => onProductClick(product)}
                    >
                      <img
                        src={product.images[0].src}
                        alt={product.images[0].alt}
                        className="h-16 w-16 object-cover rounded-none border border-neutral-100 group-hover:opacity-90"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1 min-w-0 text-left">
                        <h4 className="text-xs font-bold tracking-wide text-neutral-800 truncate group-hover:text-black uppercase">
                          {product.name}
                        </h4>
                        <p className="text-[9px] font-semibold text-neutral-400 mt-0.5 uppercase tracking-wider">
                          {product.categories.join(', ')}
                        </p>
                        <p className="text-xs font-extrabold text-neutral-900 mt-1">
                          PKR {product.price.toFixed(2)}
                        </p>
                      </div>
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 bg-[#ccff00] text-black rounded-none">
                        <ArrowRight className="h-3 w-3" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 border-t border-neutral-100 pt-6">
              <div className="rounded-none border border-dashed border-neutral-200 p-4 bg-neutral-50/50 text-left">
                <span className="text-[10px] font-black text-neutral-400 uppercase tracking-widest block">WooCommerce Live Feed</span>
                <span className="text-[11px] text-neutral-500 block mt-1.5 leading-relaxed">
                  These items automatically map to your active digital catalog on synchronization.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
