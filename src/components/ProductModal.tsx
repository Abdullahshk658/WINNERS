import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, ShoppingCart, Heart, ShieldCheck, Check, Star } from 'lucide-react';
import { Product, Review } from '../types';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number, options: { [key: string]: string }) => void;
  onAddToWishlist: (product: Product) => void;
  isWishlisted: boolean;
}

export default function ProductModal({
  product,
  onClose,
  onAddToCart,
  onAddToWishlist,
  isWishlisted,
}: ProductModalProps) {
  if (!product) return null;

  const [activeTab, setActiveTab] = useState<'desc' | 'info' | 'reviews'>('desc');
  const [activeImageIdx, setActiveImageIdx] = useState<number>(0);
  const [quantity, setQuantity] = useState<number>(1);
  const [selectedOptions, setSelectedOptions] = useState<{ [key: string]: string }>({});

  // Initialize options with first values if attributes exist
  useState(() => {
    const initialOptions: { [key: string]: string } = {};
    product.attributes.forEach((attr) => {
      if (attr.options.length > 0) {
        initialOptions[attr.name] = attr.options[0];
      }
    });
    setSelectedOptions(initialOptions);
  });

  // Mock Review Submission
  const [reviewsList, setReviewsList] = useState<Review[]>(product.reviews);
  const [newAuthor, setNewAuthor] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [showReviewSuccess, setShowReviewSuccess] = useState(false);

  const handleOptionChange = (attributeName: string, option: string) => {
    setSelectedOptions((prev) => ({
      ...prev,
      [attributeName]: option,
    }));
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor.trim() || !newContent.trim()) return;

    const newReview: Review = {
      id: `mock-r-${Date.now()}`,
      author: newAuthor,
      rating: newRating,
      date: new Date().toISOString().split('T')[0],
      content: newContent,
    };

    setReviewsList((prev) => [newReview, ...prev]);
    setNewAuthor('');
    setNewContent('');
    setNewRating(5);
    setShowReviewSuccess(true);
    setTimeout(() => setShowReviewSuccess(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
      {/* Background click closes modal */}
      <div className="absolute inset-0 cursor-pointer" onClick={onClose} />

      {/* Modal Card Content */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ duration: 0.3 }}
        className="relative bg-white w-full max-w-4xl rounded-none shadow-2xl z-10 overflow-hidden flex flex-col md:flex-row my-8 max-h-[90vh] md:max-h-[85vh]"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-30 p-2 text-neutral-500 hover:text-black transition-colors bg-white/80 rounded-none hover:bg-white border border-neutral-150"
          aria-label="Close detail modal"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Left column: Image Gallery */}
        <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-between bg-neutral-50 border-r border-neutral-100 max-h-[40vh] md:max-h-full overflow-y-auto">
          {/* Active Image */}
          <div className="aspect-square w-full rounded-none overflow-hidden bg-white shadow-xs flex items-center">
            <img
              src={product.images[activeImageIdx]?.src || "https://picsum.photos/seed/p/600/600"}
              alt={product.images[activeImageIdx]?.alt || product.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex space-x-3 mt-4">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIdx(idx)}
                  className={`h-16 w-16 rounded-none overflow-hidden bg-white border cursor-pointer transition-all ${
                    activeImageIdx === idx ? 'border-neutral-900 ring-1 ring-neutral-900' : 'border-neutral-200 hover:border-neutral-400'
                  }`}
                >
                  <img src={img.src} alt={img.alt} className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right column: Form Detail controls */}
        <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-between overflow-y-auto max-h-[50vh] md:max-h-full">
          {/* Header info */}
          <div className="text-left">
            <span className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase">
              {product.categories.join(' / ')}
            </span>
            <h2 className="mt-1.5 text-xl font-semibold tracking-wide text-neutral-900 uppercase">
              {product.name}
            </h2>

            {/* Price section */}
            <div className="mt-3 flex items-baseline space-x-3 text-lg">
              {product.on_sale && product.regular_price ? (
                <>
                  <span className="font-bold text-neutral-950">PKR {product.price.toFixed(2)}</span>
                  <span className="text-sm text-neutral-400 line-through">PKR {product.regular_price.toFixed(2)}</span>
                </>
              ) : (
                <span className="font-bold text-neutral-950">PKR {product.price.toFixed(2)}</span>
              )}
            </div>

            <div className="mt-4 border-t border-b border-neutral-100 py-3">
              <p className="text-xs text-neutral-600 leading-relaxed">
                {product.short_description || product.description.slice(0, 150) + "..."}
              </p>
            </div>
          </div>

          {/* Custom Selectors form */}
          <div className="mt-6 text-left space-y-4">
            {product.attributes.map((attr) => (
              <div key={attr.name} className="flex flex-col">
                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-1.5">
                  Select {attr.name}
                </span>
                <div className="flex flex-wrap gap-2">
                  {attr.options.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => handleOptionChange(attr.name, opt)}
                      className={`text-xs px-3.5 py-1.5 rounded-none border font-medium transition-colors ${
                        selectedOptions[attr.name] === opt
                          ? 'border-neutral-900 bg-neutral-900 text-white font-semibold'
                          : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            {/* Quantity Selector & Add to cart row */}
            <div className="flex items-end space-x-4 pt-4 border-t border-neutral-100">
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-1.5">
                  Quantity
                </span>
                <div className="flex items-center border border-neutral-200 rounded-none bg-neutral-50 p-1">
                  <button
                    disabled={quantity <= 1}
                    onClick={() => setQuantity(quantity - 1)}
                    className="px-2 text-neutral-500 hover:text-black font-semibold disabled:opacity-30"
                  >
                    -
                  </button>
                  <span className="px-4 text-xs font-bold text-neutral-800 font-mono">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-2 text-neutral-500 hover:text-black font-semibold"
                  >
                    +
                  </button>
                </div>
              </div>

              {product.stock_status !== 'outofstock' ? (
                <button
                  onClick={() => onAddToCart(product, quantity, selectedOptions)}
                  className="flex-1 flex items-center justify-center space-x-2 bg-neutral-950 hover:bg-black text-white text-xs font-bold tracking-widest uppercase py-3.5 px-4 rounded-none transition-colors shadow-xs"
                >
                  <ShoppingCart className="h-4 w-4" />
                  <span>Add to Cart</span>
                </button>
              ) : (
                <button
                  disabled
                  className="flex-1 bg-neutral-200 text-neutral-400 text-xs font-bold tracking-widest uppercase py-3.5 px-4 rounded-none cursor-not-allowed"
                >
                  Out of Stock
                </button>
              )}

              {/* Wishlist button */}
              <button
                onClick={() => onAddToWishlist(product)}
                className={`border p-3 rounded-none transition-all ${
                  isWishlisted
                    ? 'border-red-200 bg-red-50 text-red-500 shadow-xs'
                    : 'border-neutral-200 hover:border-neutral-400 text-neutral-600 hover:text-black'
                }`}
                title="Toggle Wishlist"
              >
                <Heart className={`h-4.5 w-4.5 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>

          {/* Tabbed content footer (Specs/Reviews) */}
          <div className="mt-8 border-t border-neutral-100 pt-6">
            <div className="flex space-x-6 border-b border-neutral-100 pb-2">
              <button
                onClick={() => setActiveTab('desc')}
                className={`text-[10px] font-bold tracking-widest uppercase pb-1.5 transition-colors ${
                  activeTab === 'desc' ? 'text-black border-b-2 border-black' : 'text-neutral-400 hover:text-neutral-700'
                }`}
              >
                Full Story
              </button>
              <button
                onClick={() => setActiveTab('info')}
                className={`text-[10px] font-bold tracking-widest uppercase pb-1.5 transition-colors ${
                  activeTab === 'info' ? 'text-black border-b-2 border-black' : 'text-neutral-400 hover:text-neutral-700'
                }`}
              >
                Additional Info
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`text-[10px] font-bold tracking-widest uppercase pb-1.5 transition-colors ${
                  activeTab === 'reviews' ? 'text-black border-b-2 border-black' : 'text-neutral-400 hover:text-neutral-700'
                }`}
              >
                Reviews ({reviewsList.length})
              </button>
            </div>

            <div className="mt-4 text-xs text-neutral-600 leading-relaxed text-left">
              {/* Tab: Desc */}
              {activeTab === 'desc' && (
                <p className="whitespace-pre-line">{product.description}</p>
              )}

              {/* Tab: Info */}
              {activeTab === 'info' && (
                <div className="space-y-2 font-medium">
                  <div className="flex border-b border-neutral-100 pb-2">
                    <span className="w-28 text-neutral-400 uppercase font-bold text-[9px] tracking-wider">SKU</span>
                    <span className="text-neutral-800 font-mono">BXB-M-{product.id}</span>
                  </div>
                  <div className="flex border-b border-neutral-100 pb-2">
                    <span className="w-28 text-neutral-400 uppercase font-bold text-[9px] tracking-wider">Availability</span>
                    <span className={`${product.stock_status === 'instock' ? 'text-emerald-700' : 'text-red-600'}`}>
                      {product.stock_status === 'instock' ? 'In Stock (Sync Live)' : 'Sold Out'}
                    </span>
                  </div>
                  {product.attributes.map(attr => (
                    <div key={attr.name} className="flex border-b border-neutral-100 pb-2">
                      <span className="w-28 text-neutral-400 uppercase font-bold text-[9px] tracking-wider">{attr.name}</span>
                      <span className="text-neutral-800">{attr.options.join(', ')}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Tab: Reviews */}
              {activeTab === 'reviews' && (
                <div className="space-y-6">
                  {/* Reviews List */}
                  {reviewsList.length > 0 ? (
                    <div className="space-y-4 max-h-48 overflow-y-auto pr-2">
                      {reviewsList.map((review) => (
                        <div key={review.id} className="border-b border-neutral-50 pb-3">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-neutral-950 uppercase text-[10px] tracking-wider">{review.author}</span>
                            <span className="text-[10px] text-neutral-400 font-mono">{review.date}</span>
                          </div>
                          <div className="flex text-amber-400 my-1">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star key={i} className={`h-3 w-3 ${i < review.rating ? 'fill-current text-amber-400' : 'text-neutral-200'}`} />
                            ))}
                          </div>
                          <p className="text-neutral-600 mt-1">{review.content}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-neutral-400 italic">No reviews yet for this product. Be the first to share your thoughts!</p>
                  )}

                  {/* Add Review Form */}
                  <form onSubmit={handleAddReview} className="mt-4 border-t border-neutral-100 pt-4">
                    <h5 className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-3">Add a Review</h5>
                    <div className="space-y-3">
                      <div>
                        <input
                           type="text"
                          required
                          placeholder="Your Name"
                          value={newAuthor}
                          onChange={(e) => setNewAuthor(e.target.value)}
                          className="w-full bg-neutral-50 text-xs border border-neutral-200 rounded-none py-2 px-3 focus:outline-none focus:ring-1 focus:ring-neutral-900 focus:border-neutral-900"
                        />
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Rating:</span>
                        <div className="flex space-x-1">
                          {[1, 2, 3, 4, 5].map((stars) => (
                            <button
                              key={stars}
                              type="button"
                              onClick={() => setNewRating(stars)}
                              className="text-amber-400 text-lg hover:scale-110 transition-transform"
                            >
                              {stars <= newRating ? '★' : '☆'}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <textarea
                          required
                          rows={3}
                          placeholder="Write your review here..."
                          value={newContent}
                          onChange={(e) => setNewContent(e.target.value)}
                          className="w-full bg-neutral-50 text-xs border border-neutral-200 rounded-none py-2 px-3 focus:outline-none focus:ring-1 focus:ring-neutral-900 focus:border-neutral-900"
                        />
                      </div>
                      <button
                        type="submit"
                        className="bg-neutral-900 hover:bg-black text-white text-[10px] font-bold tracking-widest uppercase py-2 px-4 rounded-none transition-colors"
                      >
                        Submit Review
                      </button>
                    </div>

                    {showReviewSuccess && (
                      <div className="mt-3 flex items-center space-x-2 text-emerald-700 bg-emerald-50 border border-emerald-150 p-2.5 rounded-none">
                        <Check className="h-4 w-4" />
                        <span className="text-[10px] font-semibold uppercase tracking-wider">Review Added Successfully (Simulated)!</span>
                      </div>
                    )}
                  </form>
                </div>
              )}
            </div>
          </div>

          <div className="mt-8 flex items-center space-x-2.5 text-[10px] font-mono uppercase text-neutral-400 tracking-wider">
            <ShieldCheck className="h-4 w-4 text-neutral-400" />
            <span>Authenticated WooCommerce Sync-Checked Node</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
