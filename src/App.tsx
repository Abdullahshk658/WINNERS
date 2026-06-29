import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Heart,
  X,
  Trash2,
  ShoppingCart,
  ArrowRight,
  ShieldCheck,
  LayoutGrid,
  Settings,
  HelpCircle
} from 'lucide-react';

import { Product, CartItem, Order, WooCommerceCredentials, LogEntry } from './types';
import { mockProducts } from './data/mockProducts';

import Header from './components/Header';
import Hero from './components/Hero';
import Lookbook from './components/Lookbook';
import ProductGrid from './components/ProductGrid';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import WooCommerceHub from './components/WooCommerceHub';
import SearchOverlay from './components/SearchOverlay';
import Footer from './components/Footer';

export default function App() {
  // --- States ---
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [activeSection, setActiveSection] = useState<string>('shop');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Overlays
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [hubOpen, setHubOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  // Selected Product Detail Modal
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // WooCommerce Credentials
  const [credentials, setCredentials] = useState<WooCommerceCredentials>({
    url: '',
    consumerKey: '',
    consumerSecret: '',
    isConnected: false,
    isSimulated: true,
  });

  // REST Sync Logs
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [syncLoading, setSyncLoading] = useState(false);

  // --- Initial Loading / Local Storage Recovery ---
  useEffect(() => {
    // Recover Cart
    const savedCart = localStorage.getItem('bxb_cart');
    if (savedCart) {
      try { setCartItems(JSON.parse(savedCart)); } catch (e) { console.error(e); }
    }

    // Recover Wishlist
    const savedWishlist = localStorage.getItem('bxb_wishlist');
    if (savedWishlist) {
      try { setWishlistIds(JSON.parse(savedWishlist)); } catch (e) { console.error(e); }
    }

    // Recover Credentials
    const savedCreds = localStorage.getItem('bxb_wc_creds');
    if (savedCreds) {
      try { setCredentials(JSON.parse(savedCreds)); } catch (e) { console.error(e); }
    }

    // Recover Sync Logs
    const savedLogs = localStorage.getItem('bxb_logs');
    if (savedLogs) {
      try { setLogs(JSON.parse(savedLogs)); } catch (e) { console.error(e); }
    }
  }, []);

  // --- Persistence Side-Effects ---
  useEffect(() => {
    localStorage.setItem('bxb_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('bxb_wishlist', JSON.stringify(wishlistIds));
  }, [wishlistIds]);

  useEffect(() => {
    localStorage.setItem('bxb_wc_creds', JSON.stringify(credentials));
  }, [credentials]);

  useEffect(() => {
    localStorage.setItem('bxb_logs', JSON.stringify(logs));
  }, [logs]);

  // Handle active catalog source switches
  useEffect(() => {
    if (credentials.isSimulated) {
      setProducts(mockProducts);
    } else if (credentials.isConnected) {
      // Re-sync live products
      syncWooCommerceProducts();
    }
  }, [credentials.isSimulated, credentials.isConnected]);

  // --- WooCommerce Response Payload Normalizer ---
  const normalizeWooCommerceProducts = (wcProducts: any[]): Product[] => {
    return wcProducts.map((p: any) => {
      // Extract Images
      const images = p.images && p.images.length > 0
        ? p.images.map((img: any) => ({
            src: img.src,
            alt: img.name || p.name
          }))
        : [{ src: "https://picsum.photos/seed/placeholder/800/800", alt: p.name }];

      // Extract Categories
      const categories = p.categories && p.categories.length > 0
        ? p.categories.map((c: any) => c.name)
        : ["Uncategorized"];

      // Extract Attributes
      const attributes = p.attributes && p.attributes.length > 0
        ? p.attributes.map((attr: any) => ({
            name: attr.name,
            options: attr.options || []
          }))
        : [];

      return {
        id: p.id,
        name: p.name,
        price: parseFloat(p.price) || parseFloat(p.regular_price) || 0,
        regular_price: parseFloat(p.regular_price) || undefined,
        sale_price: parseFloat(p.sale_price) || undefined,
        on_sale: p.on_sale || false,
        images,
        description: p.description?.replace(/<[^>]*>/g, '') || "No description provided.",
        short_description: p.short_description?.replace(/<[^>]*>/g, '') || undefined,
        categories,
        stock_status: p.stock_status === 'instock' ? 'instock' : 'outofstock',
        stock_quantity: p.stock_quantity || undefined,
        rating: parseFloat(p.average_rating) || 5.0,
        reviews: [], // Will populate with custom reviews
        attributes,
        isNew: p.date_created ? (new Date().getTime() - new Date(p.date_created).getTime() < 30 * 24 * 60 * 60 * 1000) : false
      };
    });
  };

  // --- Handlers ---
  const handleToggleMode = () => {
    setCredentials(prev => ({
      ...prev,
      isSimulated: !prev.isSimulated,
      isConnected: !prev.isSimulated ? false : prev.isConnected,
    }));
  };

  const addLog = (entry: LogEntry) => {
    setLogs(prev => [entry, ...prev]);
  };

  const handleClearLogs = () => {
    setLogs([]);
  };

  // 1. Test Handshake Handlers
  const testWooCommerceConnection = async (): Promise<boolean> => {
    const logId = `log-${Date.now()}`;
    addLog({
      id: logId,
      timestamp: new Date().toLocaleTimeString(),
      method: 'GET',
      endpoint: '/system_status',
      status: 100, // pending
    });

    try {
      const headers: any = {
        'x-wc-url': credentials.url,
        'x-wc-key': credentials.consumerKey,
        'x-wc-secret': credentials.consumerSecret,
      };

      const response = await fetch('/api/woocommerce/test-connection', { headers });
      const data = await response.json();

      if (response.ok && !data.error) {
        addLog({
          id: `log-res-${Date.now()}`,
          timestamp: new Date().toLocaleTimeString(),
          method: 'GET',
          endpoint: `/system_status (Handshake Response for ${logId})`,
          status: response.status,
          response: JSON.stringify({
            status: 'connection_verified',
            wp_version: data.environment?.wp_version || 'N/A',
            wc_version: data.environment?.wc_version || 'N/A',
            currency: data.settings?.currency || 'USD',
          }, null, 2),
        });

        setCredentials(prev => ({ ...prev, isConnected: true }));
        return true;
      } else {
        addLog({
          id: `log-res-${Date.now()}`,
          timestamp: new Date().toLocaleTimeString(),
          method: 'GET',
          endpoint: `/system_status (Failed Response for ${logId})`,
          status: response.status,
          response: JSON.stringify(data, null, 2),
        });

        setCredentials(prev => ({ ...prev, isConnected: false }));
        return false;
      }
    } catch (err: any) {
      addLog({
        id: `log-err-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString(),
        method: 'GET',
        endpoint: `/system_status (Error for ${logId})`,
        status: 500,
        response: JSON.stringify({ error: err.message }, null, 2),
      });

      setCredentials(prev => ({ ...prev, isConnected: false }));
      return false;
    }
  };

  // 2. Query Live Products
  const syncWooCommerceProducts = async (): Promise<void> => {
    setSyncLoading(true);
    const logId = `log-${Date.now()}`;
    addLog({
      id: logId,
      timestamp: new Date().toLocaleTimeString(),
      method: 'GET',
      endpoint: '/products?per_page=40',
      status: 100, // pending
    });

    try {
      const headers: any = {
        'x-wc-url': credentials.url,
        'x-wc-key': credentials.consumerKey,
        'x-wc-secret': credentials.consumerSecret,
      };

      const response = await fetch('/api/woocommerce/products?per_page=40', { headers });
      const data = await response.json();

      if (response.ok && Array.isArray(data)) {
        addLog({
          id: `log-res-${Date.now()}`,
          timestamp: new Date().toLocaleTimeString(),
          method: 'GET',
          endpoint: `/products (Catalog Response for ${logId})`,
          status: response.status,
          response: `Loaded ${data.length} active WordPress products schema.`,
        });

        const normalized = normalizeWooCommerceProducts(data);
        if (normalized.length > 0) {
          setProducts(normalized);
        } else {
          // If synced products list is empty, keep mock data but notify
          addLog({
            id: `log-warn-${Date.now()}`,
            timestamp: new Date().toLocaleTimeString(),
            method: 'GET',
            endpoint: '/products (Notice)',
            status: 200,
            response: 'Your live WooCommerce catalog is empty. Standard fallback products displayed.',
          });
          setProducts(mockProducts);
        }
      } else {
        addLog({
          id: `log-err-${Date.now()}`,
          timestamp: new Date().toLocaleTimeString(),
          method: 'GET',
          endpoint: `/products (Error for ${logId})`,
          status: response.status,
          response: JSON.stringify(data, null, 2),
        });
      }
    } catch (err: any) {
      addLog({
        id: `log-err-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString(),
        method: 'GET',
        endpoint: `/products (Crash for ${logId})`,
        status: 500,
        response: JSON.stringify({ error: err.message }, null, 2),
      });
    } finally {
      setSyncLoading(false);
    }
  };

  // 3. Add to Basket
  const handleAddToCart = (product: Product, qty: number = 1, options: { [key: string]: string } = {}) => {
    const selectedColor = options['Color'] || undefined;
    const selectedSize = options['Size'] || options['Bed Size'] || options['Diameter'] || options['Length'] || options['Metal Finish'] || options['Set Composition'] || undefined;

    // Generate custom unique item key based on selected options
    const cartItemId = `${product.id}-${selectedColor || ''}-${selectedSize || ''}`;

    setCartItems(prev => {
      const existing = prev.find(item => item.id === cartItemId);
      if (existing) {
        return prev.map(item =>
          item.id === cartItemId ? { ...item, quantity: item.quantity + qty } : item
        );
      }
      return [...prev, { id: cartItemId, product, quantity: qty, selectedColor, selectedSize }];
    });

    setCartOpen(true);
  };

  const handleRemoveFromCart = (cartItemId: string) => {
    setCartItems(prev => prev.filter(item => item.id !== cartItemId));
  };

  const handleUpdateCartQty = (cartItemId: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveFromCart(cartItemId);
      return;
    }
    setCartItems(prev =>
      prev.map(item => (item.id === cartItemId ? { ...item, quantity: newQty } : item))
    );
  };

  // 4. Toggle Wishlists
  const handleToggleWishlist = (product: Product) => {
    const prodId = String(product.id);
    setWishlistIds(prev =>
      prev.includes(prodId) ? prev.filter(id => id !== prodId) : [...prev, prodId]
    );
  };

  const handleRemoveWishlistId = (prodId: string) => {
    setWishlistIds(prev => prev.filter(id => id !== prodId));
  };

  const handleExploreCategory = (category?: string) => {
    if (category) {
      setSelectedCategory(category);
    }
    setActiveSection('shop');
    // Scroll smoothly to shop grid
    const el = document.getElementById('shop-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOrderCompleted = (order: Order) => {
    // Clear shopping cart on successful checkout placement
    setCartItems([]);
  };

  // Find products matching wishlist IDs
  const wishlistedProducts = products.filter(p => wishlistIds.includes(String(p.id)));

  return (
    <div className="min-h-screen bg-white text-neutral-900 font-sans flex flex-col antialiased">
      {/* Editorial Header */}
      <Header
        cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
        wishlistCount={wishlistIds.length}
        onCartToggle={() => setCartOpen(true)}
        onWishlistToggle={() => setWishlistOpen(true)}
        onSearchToggle={() => setSearchOpen(true)}
        onHubToggle={() => setHubOpen(true)}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        wcConnected={credentials.isConnected}
        wcSimulated={credentials.isSimulated}
      />

      {/* Main Sections */}
      <main className="flex-1">
        {activeSection === 'shop' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {/* Elegant slider */}
            <Hero onExploreClick={handleExploreCategory} />

            {/* Signature interactive lookbook */}
            <Lookbook
              products={products}
              onProductClick={setSelectedProduct}
              onAddToCart={(p) => handleAddToCart(p, 1)}
            />

            {/* Structured Product Catalog Grid */}
            <ProductGrid
              products={products}
              onProductClick={setSelectedProduct}
              onAddToCart={(p) => handleAddToCart(p, 1)}
              onAddToWishlist={handleToggleWishlist}
              wishlistIds={wishlistIds}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
            />
          </motion.div>
        )}

        {activeSection === 'lookbook' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Lookbook
              products={products}
              onProductClick={setSelectedProduct}
              onAddToCart={(p) => handleAddToCart(p, 1)}
            />
          </motion.div>
        )}

        {activeSection === 'integration' && (
          <div className="max-w-4xl mx-auto py-16 px-6 md:px-12">
            <div className="text-center mb-10">
              <span className="text-[10px] font-bold tracking-[0.25em] text-neutral-400 uppercase">WordPress Connectivity</span>
              <h1 className="mt-2 text-3xl font-light tracking-[0.06em] text-neutral-900 font-sans uppercase">WooCommerce Settings</h1>
              <div className="mx-auto mt-3 h-[1px] w-12 bg-neutral-900" />
            </div>

            <div className="bg-white border border-neutral-200 rounded-sm p-6 shadow-xs">
              <div className="flex bg-neutral-50 rounded border border-neutral-200 p-1 mb-6">
                <button
                  onClick={() => handleToggleMode()}
                  className={`flex-1 text-center py-2.5 text-xs font-semibold uppercase tracking-wider rounded-sm transition-all ${
                    !credentials.isSimulated
                      ? 'bg-neutral-900 text-white shadow-xs'
                      : 'text-neutral-500 hover:text-black'
                  }`}
                >
                  Connect Live WooCommerce Store
                </button>
                <button
                  onClick={() => handleToggleMode()}
                  className={`flex-1 text-center py-2.5 text-xs font-semibold uppercase tracking-wider rounded-sm transition-all ${
                    credentials.isSimulated
                      ? 'bg-neutral-900 text-white shadow-xs'
                      : 'text-neutral-500 hover:text-black'
                  }`}
                >
                  Simulated Local Sandbox
                </button>
              </div>

              {credentials.isSimulated ? (
                <div className="py-8 text-center max-w-sm mx-auto space-y-4">
                  <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest bg-neutral-100 py-1 px-3.5 rounded-sm">
                    Active Source: Local Cache
                  </span>
                  <p className="text-xs text-neutral-500 leading-relaxed">
                    You are in sandbox demo mode. The catalog has been populated with high-quality, pre-built design furniture, ceramic vases, lights, and organic bed linens. Undergo mock checkouts or review placements to test systems.
                  </p>
                  <button
                    onClick={() => setActiveSection('shop')}
                    className="bg-black text-white text-[10px] font-bold tracking-widest uppercase px-6 py-2.5 hover:bg-neutral-800 rounded-sm transition-colors"
                  >
                    Return to Catalog Grid
                  </button>
                </div>
              ) : (
                <div className="space-y-6 text-left">
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest block mb-1">
                        WordPress Website URL
                      </label>
                      <input
                        type="url"
                        placeholder="https://yourwordpressstore.com"
                        value={credentials.url}
                        onChange={(e) => setCredentials({ ...credentials, url: e.target.value })}
                        className="w-full text-xs bg-neutral-50 border border-neutral-200 rounded-sm py-2 px-3 focus:outline-none focus:ring-1 focus:ring-neutral-900"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest block mb-1">
                          Consumer Key (ck_...)
                        </label>
                        <input
                          type="text"
                          placeholder="ck_..."
                          value={credentials.consumerKey}
                          onChange={(e) => setCredentials({ ...credentials, consumerKey: e.target.value })}
                          className="w-full text-xs bg-neutral-50 border border-neutral-200 rounded-sm py-2 px-3 focus:outline-none focus:ring-1 focus:ring-neutral-900 font-mono"
                        />
                      </div>
                      <div>
                        <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest block mb-1">
                          Consumer Secret (cs_...)
                        </label>
                        <input
                          type="password"
                          placeholder="cs_..."
                          value={credentials.consumerSecret}
                          onChange={(e) => setCredentials({ ...credentials, consumerSecret: e.target.value })}
                          className="w-full text-xs bg-neutral-50 border border-neutral-200 rounded-sm py-2 px-3 focus:outline-none focus:ring-1 focus:ring-neutral-900 font-mono"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4 border-t border-neutral-100 pt-6">
                    <button
                      disabled={!credentials.url || !credentials.consumerKey || !credentials.consumerSecret}
                      onClick={async () => {
                        const ok = await testWooCommerceConnection();
                        if (ok) syncWooCommerceProducts();
                      }}
                      className="flex-1 bg-black hover:bg-neutral-800 text-white text-[10px] font-bold tracking-widest uppercase py-3.5 px-4 rounded-sm transition-colors disabled:opacity-40"
                    >
                      Test Credentials & Fetch Products
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Foot rail */}
      <Footer />

      {/* --- Overlay Modals (Rendered conditionally with slide drawers) --- */}

      {/* Search overlay portal */}
      <SearchOverlay
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        products={products}
        onProductClick={setSelectedProduct}
      />

      {/* WooCommerce sync control panel drawer */}
      <AnimatePresence>
        {hubOpen && (
          <WooCommerceHub
            isOpen={hubOpen}
            onClose={() => setHubOpen(false)}
            credentials={credentials}
            onUpdateCredentials={setCredentials}
            logs={logs}
            onClearLogs={handleClearLogs}
            onTestConnection={testWooCommerceConnection}
            onSyncProducts={syncWooCommerceProducts}
            loading={syncLoading}
          />
        )}
      </AnimatePresence>

      {/* Product quick-view detail modal */}
      <AnimatePresence>
        {selectedProduct && (
          <ProductModal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
            onAddToCart={handleAddToCart}
            onAddToWishlist={handleToggleWishlist}
            isWishlisted={wishlistIds.includes(String(selectedProduct.id))}
          />
        )}
      </AnimatePresence>

      {/* Cart sliding drawer */}
      <AnimatePresence>
        {cartOpen && (
          <CartDrawer
            isOpen={cartOpen}
            onClose={() => setCartOpen(false)}
            cartItems={cartItems}
            onRemoveFromCart={handleRemoveFromCart}
            onUpdateQuantity={handleUpdateCartQty}
            onProceedToCheckout={() => {
              setCartOpen(false);
              setCheckoutOpen(true);
            }}
          />
        )}
      </AnimatePresence>

      {/* Wishlist panel drawer */}
      <AnimatePresence>
        {wishlistOpen && (
          <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs">
            <div className="absolute inset-0 cursor-pointer" onClick={() => setWishlistOpen(false)} />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between"
            >
              <div className="p-6 border-b border-neutral-100 flex items-center justify-between">
                <div className="flex items-center space-x-2.5 text-left">
                  <Heart className="h-5 w-5 text-red-500 fill-current" />
                  <h2 className="text-sm font-bold tracking-widest text-neutral-900 uppercase">My Wishlist</h2>
                  <span className="text-xs bg-neutral-100 font-bold px-2 py-0.5 rounded-full font-mono">
                    {wishlistIds.length}
                  </span>
                </div>
                <button
                  onClick={() => setWishlistOpen(false)}
                  className="p-1 rounded-full text-neutral-400 hover:text-black hover:bg-neutral-50 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Wishlist Body */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {wishlistedProducts.length > 0 ? (
                  wishlistedProducts.map((p) => (
                    <div key={p.id} className="flex space-x-4 border-b border-neutral-50 pb-5 items-center text-left">
                      <img
                        src={p.images[0]?.src || "https://picsum.photos/seed/placeholder/200/200"}
                        alt={p.images[0]?.alt || p.name}
                        className="h-16 w-16 object-cover rounded-sm border border-neutral-100 cursor-pointer"
                        onClick={() => {
                          setSelectedProduct(p);
                          setWishlistOpen(false);
                        }}
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1 min-w-0 cursor-pointer" onClick={() => {
                        setSelectedProduct(p);
                        setWishlistOpen(false);
                      }}>
                        <h3 className="text-xs font-bold text-neutral-900 tracking-wide uppercase truncate">
                          {p.name}
                        </h3>
                        <p className="text-xs font-semibold text-neutral-900 mt-1">PKR {p.price.toFixed(2)}</p>
                      </div>

                      <div className="flex items-center space-x-2 shrink-0">
                        {p.stock_status !== 'outofstock' && (
                          <button
                            onClick={() => {
                              handleAddToCart(p, 1);
                              setWishlistOpen(false);
                            }}
                            className="bg-neutral-900 text-white hover:bg-black rounded-sm p-2 transition-colors"
                            title="Add to cart"
                          >
                            <ShoppingCart className="h-3.5 w-3.5" />
                          </button>
                        )}
                        <button
                          onClick={() => handleRemoveWishlistId(String(p.id))}
                          className="text-neutral-400 hover:text-red-600 p-2 transition-colors"
                          title="Remove Favorite"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-20">
                    <Heart className="h-8 w-8 text-neutral-200 stroke-[1.5]" />
                    <div>
                      <h3 className="text-xs font-bold tracking-widest text-neutral-800 uppercase">Wishlist is Empty</h3>
                      <p className="text-xs text-neutral-400 max-w-xs mx-auto mt-2 leading-relaxed">
                        Tap the heart icons while browsing our collection to save your absolute favorites for future reference.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="p-6 border-t border-neutral-100 bg-neutral-50/50">
                <button
                  onClick={() => {
                    setWishlistOpen(false);
                    setActiveSection('shop');
                  }}
                  className="w-full bg-neutral-950 hover:bg-black text-white text-xs font-bold tracking-widest uppercase py-4 rounded-sm transition-colors"
                >
                  Continue Browsing
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Detailed secure billing checkout portal */}
      <AnimatePresence>
        {checkoutOpen && (
          <CheckoutModal
            isOpen={checkoutOpen}
            onClose={() => setCheckoutOpen(false)}
            cartItems={cartItems}
            subtotal={cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0)}
            wcConnected={credentials.isConnected}
            wcCredentials={credentials}
            onOrderCompleted={handleOrderCompleted}
            onAddLog={addLog}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
