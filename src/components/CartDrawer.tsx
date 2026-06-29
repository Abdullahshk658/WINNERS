import { X, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onRemoveFromCart: (cartItemId: string) => void;
  onUpdateQuantity: (cartItemId: string, quantity: number) => void;
  onProceedToCheckout: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onRemoveFromCart,
  onUpdateQuantity,
  onProceedToCheckout,
}: CartDrawerProps) {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const freeShippingThreshold = 15000;
  const progressPercent = Math.min((subtotal / freeShippingThreshold) * 100, 100);
  const remainingForFreeShipping = freeShippingThreshold - subtotal;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs">
      {/* Background overlay click closes drawer */}
      <div className="absolute inset-0 cursor-pointer" onClick={onClose} />

      {/* Drawer Content */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'tween', duration: 0.3, ease: 'easeOut' }}
        className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between"
      >
        {/* Drawer Header */}
        <div className="p-6 border-b border-neutral-150 flex items-center justify-between bg-neutral-950 text-white">
          <div className="flex items-center space-x-2.5 text-left">
            <ShoppingBag className="h-5 w-5 text-[#ccff00]" />
            <h2 className="text-xs font-black tracking-widest uppercase">Shopping Bag</h2>
            <span className="text-xs bg-[#ccff00] text-black font-black px-2 py-0.5 rounded-none font-mono">
              {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-none text-neutral-400 hover:text-white hover:bg-neutral-900 transition-colors border border-neutral-800 cursor-pointer"
            aria-label="Close Bag"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Free Shipping Progress Indicator with Neon Lime styling */}
        {cartItems.length > 0 && (
          <div className="px-6 py-4 bg-neutral-50/80 border-b border-neutral-100 text-left">
            {remainingForFreeShipping > 0 ? (
              <p className="text-[11px] text-neutral-600 font-semibold uppercase tracking-wide">
                Add <span className="font-extrabold text-black">PKR {remainingForFreeShipping.toFixed(2)}</span> more to unlock{' '}
                <span className="font-black text-neutral-950 underline decoration-[#ccff00] decoration-2">Free Express Shipping</span>!
              </p>
            ) : (
              <p className="text-[11px] font-black text-emerald-800 uppercase tracking-widest flex items-center">
                🎉 Congratulations! You unlocked Free Shipping!
              </p>
            )}
            <div className="mt-2.5 h-1.5 w-full rounded-none bg-neutral-200 overflow-hidden">
              <div
                style={{ width: `${progressPercent}%` }}
                className={`h-full rounded-none transition-all duration-500 ${
                  progressPercent >= 100 ? 'bg-emerald-600' : 'bg-[#ccff00]'
                }`}
              />
            </div>
          </div>
        )}

        {/* Items List Drawer Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {cartItems.length > 0 ? (
            cartItems.map((item) => (
              <div key={item.id} className="flex space-x-4 border-b border-neutral-100 pb-5 items-start text-left">
                {/* Thumb */}
                <img
                  src={item.product.images[0]?.src || "https://picsum.photos/seed/placeholder/200/200"}
                  alt={item.product.images[0]?.alt || item.product.name}
                  className="h-20 w-20 object-cover rounded-none border border-neutral-200"
                  referrerPolicy="no-referrer"
                />

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-xs font-black text-neutral-950 tracking-wide uppercase truncate">
                    {item.product.name}
                  </h3>

                  {/* Attributes Previews */}
                  {(item.selectedColor || item.selectedSize) && (
                    <div className="flex flex-wrap gap-1 mt-1.5 text-[9px] font-bold uppercase tracking-wider text-neutral-500">
                      {item.selectedColor && (
                        <span className="bg-neutral-100 px-1.5 py-0.5 border border-neutral-200/50">
                          {item.selectedColor}
                        </span>
                      )}
                      {item.selectedSize && (
                        <span className="bg-neutral-100 px-1.5 py-0.5 border border-neutral-200/50">
                          Size: {item.selectedSize}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Price */}
                  <p className="text-xs font-bold text-neutral-900 mt-2">
                    PKR {item.product.price.toFixed(2)}
                  </p>

                  {/* Controls */}
                  <div className="flex items-center justify-between mt-3">
                    {/* Quantity Selector */}
                    <div className="flex items-center border border-neutral-200 rounded-none bg-neutral-50 p-0.5">
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        className="px-2 text-neutral-500 hover:text-black font-extrabold cursor-pointer text-xs"
                      >
                        -
                      </button>
                      <span className="px-3 text-xs font-black font-mono text-neutral-800">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="px-2 text-neutral-500 hover:text-black font-extrabold cursor-pointer text-xs"
                      >
                        +
                      </button>
                    </div>

                    {/* Trash remove button */}
                    <button
                      onClick={() => onRemoveFromCart(item.id)}
                      className="text-neutral-400 hover:text-red-600 p-1 rounded-none hover:bg-neutral-100 transition-colors cursor-pointer"
                      title="Remove product"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-20">
              <div className="rounded-none bg-neutral-950 p-6 border border-neutral-800">
                <ShoppingBag className="h-8 w-8 text-[#ccff00]" />
              </div>
              <div>
                <h3 className="text-xs font-bold tracking-widest text-neutral-800 uppercase">Your Bag is Empty</h3>
                <p className="text-xs text-neutral-400 max-w-xs mx-auto mt-2 leading-relaxed">
                  Fill it with our premium athletic sneakers, zero-chafe training shirts, windbreakers, or elite performance apparel.
                </p>
              </div>
              <button
                onClick={onClose}
                className="mt-4 bg-neutral-950 text-[#ccff00] hover:bg-black text-[10px] font-bold tracking-widest uppercase px-6 py-2.5 rounded-none transition-colors cursor-pointer border border-[#ccff00]/40"
              >
                Start Shopping
              </button>
            </div>
          )}
        </div>

        {/* Drawer Footer Checkout CTA */}
        {cartItems.length > 0 && (
          <div className="p-6 border-t border-neutral-150 bg-neutral-50/80 space-y-4">
            <div className="flex items-center justify-between text-left">
              <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Subtotal</span>
              <span className="text-base font-black text-neutral-900 font-mono">PKR {subtotal.toFixed(2)}</span>
            </div>
            <p className="text-[10px] text-neutral-400 leading-normal text-left uppercase tracking-wide">
              Shipping, taxes, and potential discounts are calculated dynamically on checkout.
            </p>

            <button
              onClick={onProceedToCheckout}
              className="w-full flex items-center justify-center space-x-2 bg-neutral-950 hover:bg-black text-[#ccff00] hover:text-[#ccff00] text-xs font-black tracking-widest uppercase py-4 rounded-none shadow-sm transition-all group border border-neutral-900 cursor-pointer shadow-[0_4px_12px_rgba(204,255,0,0.1)]"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 text-[#ccff00]" />
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
