import { useState } from 'react';
import { motion } from 'motion/react';
import { Eye, ShoppingCart, Heart } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onAddToWishlist: (product: Product) => void;
  isWishlisted: boolean;
}

export default function ProductCard({
  product,
  onProductClick,
  onAddToCart,
  onAddToWishlist,
  isWishlisted,
}: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const discount = product.regular_price && product.on_sale
    ? Math.round(((product.regular_price - product.price) / product.regular_price) * 100)
    : 0;

  const primaryImg = product.images[0]?.src || "https://picsum.photos/seed/placeholder/800/800";
  const secondaryImg = product.images[1]?.src || primaryImg;

  return (
    <div
      className="group flex flex-col h-full bg-white relative cursor-pointer border border-neutral-100 hover:shadow-lg transition-all duration-300 p-2 text-left"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onProductClick(product)}
    >
      {/* Product Image Container */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-neutral-100 rounded-none">
        {/* Badges */}
        <div className="absolute top-3 left-3 z-20 flex flex-col gap-1 pointer-events-none">
          {product.isNew && (
            <span className="bg-neutral-950 text-white text-[8px] font-black tracking-widest uppercase px-2.5 py-1 rounded-none">
              NEW DROPS
            </span>
          )}
          {product.on_sale && discount > 0 && (
            <span className="bg-[#ccff00] text-black text-[8px] font-black tracking-widest uppercase px-2.5 py-1 rounded-none shadow-[0_2px_8px_rgba(204,255,0,0.2)]">
              SALE -{discount}%
            </span>
          )}
          {product.stock_status === 'outofstock' && (
            <span className="bg-neutral-800 text-neutral-300 text-[8px] font-black tracking-widest uppercase px-2.5 py-1 rounded-none">
              SOLD OUT
            </span>
          )}
        </div>

        {/* Favorite Icon Overlay */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onAddToWishlist(product);
          }}
          className={`absolute top-3 right-3 z-20 h-8 w-8 rounded-none border border-neutral-200/60 bg-white/90 backdrop-blur-xs flex items-center justify-center transition-all cursor-pointer ${
            isWishlisted
              ? 'text-red-500 bg-red-50/50 scale-105'
              : 'text-neutral-500 hover:text-black hover:scale-105'
          }`}
          aria-label="Toggle Wishlist"
        >
          <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-current stroke-current' : 'stroke-[1.5]'}`} />
        </button>

        {/* Smooth hover image swap with slide and subtle zoom effects */}
        <div className="relative h-full w-full overflow-hidden">
          <img
            src={primaryImg}
            alt={product.images[0]?.alt || product.name}
            className={`h-full w-full object-cover object-center transition-all duration-700 ease-out ${
              isHovered ? 'scale-105 -translate-x-4 opacity-0' : 'scale-100 translate-x-0 opacity-100'
            }`}
            referrerPolicy="no-referrer"
          />
          <img
            src={secondaryImg}
            alt={product.images[1]?.alt || product.name}
            className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-700 ease-out ${
              isHovered ? 'scale-100 translate-x-0 opacity-100' : 'scale-95 translate-x-full opacity-0'
            }`}
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Action Panel sliding from bottom */}
        <div className="absolute inset-x-0 bottom-0 z-20 p-2 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 flex space-x-1.5 bg-gradient-to-t from-black/20 via-black/5 to-transparent">
          {product.stock_status !== 'outofstock' ? (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart(product);
              }}
              className="flex-1 flex items-center justify-center space-x-1.5 bg-neutral-950 hover:bg-black text-[#ccff00] text-[9px] font-black tracking-widest uppercase py-2.5 px-2 rounded-none transition-all cursor-pointer border border-neutral-900 shadow-sm"
            >
              <ShoppingCart className="h-3 w-3" />
              <span>Add to Cart</span>
            </button>
          ) : (
            <button
              disabled
              className="flex-1 bg-neutral-200 text-neutral-400 text-[9px] font-black tracking-widest uppercase py-2.5 px-2 rounded-none cursor-not-allowed"
            >
              Out of stock
            </button>
          )}

          <button
            onClick={(e) => {
              e.stopPropagation();
              onProductClick(product);
            }}
            className="bg-white border border-neutral-200 hover:bg-neutral-50 text-neutral-800 p-2 rounded-none transition-colors flex items-center justify-center cursor-pointer"
            title="Quick View"
          >
            <Eye className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Meta details */}
      <div className="mt-3.5 flex flex-col flex-1">
        <span className="text-[9px] font-bold tracking-widest uppercase text-neutral-400">
          {product.categories.join(', ')}
        </span>
        <h3 className="mt-1 text-xs font-bold tracking-tight text-neutral-900 group-hover:text-black transition-colors uppercase truncate">
          {product.name}
        </h3>

        {/* Ratings */}
        <div className="flex items-center space-x-1 mt-1">
          <div className="flex text-[#ccff00] drop-shadow-sm font-sans">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} className={`text-xs ${i < Math.floor(product.rating) ? '★' : '☆'}`}></span>
            ))}
          </div>
          <span className="text-[9px] font-mono font-bold text-neutral-400">({product.rating.toFixed(1)})</span>
        </div>

        {/* Prices */}
        <div className="mt-2 flex items-baseline space-x-2 text-xs">
          {product.on_sale && product.regular_price ? (
            <>
              <span className="font-extrabold text-neutral-900">PKR {product.price.toFixed(2)}</span>
              <span className="text-neutral-400 line-through font-normal">PKR {product.regular_price.toFixed(2)}</span>
            </>
          ) : (
            <span className="font-extrabold text-neutral-900">PKR {product.price.toFixed(2)}</span>
          )}
        </div>
      </div>
    </div>
  );
}
