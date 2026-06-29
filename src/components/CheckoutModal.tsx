import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CreditCard, ChevronRight, CheckCircle2, ShoppingBag, ShieldAlert, FileCode2, Copy } from 'lucide-react';
import { CartItem, BillingDetails, Order, LogEntry } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  subtotal: number;
  wcConnected: boolean;
  wcCredentials: any;
  onOrderCompleted: (order: Order) => void;
  onAddLog: (entry: LogEntry) => void;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  cartItems,
  subtotal,
  wcConnected,
  wcCredentials,
  onOrderCompleted,
  onAddLog,
}: CheckoutModalProps) {
  if (!isOpen) return null;

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Address Billing state
  const [billing, setBilling] = useState<BillingDetails>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postcode: '',
    country: 'United States',
  });

  // Coupon state
  const [couponCode, setCouponCode] = useState<string>('');
  const [discountPercent, setDiscountPercent] = useState<number>(0);
  const [couponSuccess, setCouponSuccess] = useState<boolean>(false);

  // Payment states (Simulated)
  const [cardNum, setCardNum] = useState<string>('');
  const [cardExpiry, setCardExpiry] = useState<string>('');
  const [cardCVC, setCardCVC] = useState<string>('');

  // Form errors
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});

  // Created Order response to show on completion screen
  const [createdOrder, setCreatedOrder] = useState<any | null>(null);

  // Cost breakups
  const shippingCost = subtotal >= 15000 ? 0 : 1000;
  const discountAmount = subtotal * (discountPercent / 100);
  const totalCost = subtotal + shippingCost - discountAmount;

  const applyCoupon = () => {
    const code = couponCode.toUpperCase().trim();
    if (code === 'WINNERS20' || code === 'WOO20') {
      setDiscountPercent(20);
      setCouponSuccess(true);
      setErrorMsg(null);
    } else {
      setErrorMsg('Invalid discount code. Try WINNERS20 for 20% off.');
      setCouponSuccess(false);
      setDiscountPercent(0);
    }
  };

  const validateAddress = () => {
    const errs: { [key: string]: string } = {};
    if (!billing.firstName.trim()) errs.firstName = 'First name required';
    if (!billing.lastName.trim()) errs.lastName = 'Last name required';
    if (!billing.email.trim() || !billing.email.includes('@')) errs.email = 'Valid email required';
    if (!billing.phone.trim()) errs.phone = 'Phone number required';
    if (!billing.address.trim()) errs.address = 'Street address required';
    if (!billing.city.trim()) errs.city = 'City is required';
    if (!billing.postcode.trim()) errs.postcode = 'Postcode/ZIP required';

    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validatePayment = () => {
    const errs: { [key: string]: string } = {};
    if (cardNum.replace(/\s+/g, '').length < 16) errs.cardNum = 'Enter 16-digit card number';
    if (!cardExpiry.includes('/')) errs.expiry = 'Use MM/YY';
    if (cardCVC.length < 3) errs.cvc = 'Enter CVV';

    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNextStep = () => {
    if (step === 1) {
      if (validateAddress()) setStep(2);
    }
  };

  const submitOrder = async () => {
    if (!validatePayment()) return;

    setLoading(true);
    setErrorMsg(null);

    // Prepare WooCommerce Schema Body
    const woocommerceOrderPayload = {
      payment_method: 'bacs',
      payment_method_title: 'Direct Bank Transfer (WINNERS Store)',
      set_paid: true,
      billing: {
        first_name: billing.firstName,
        last_name: billing.lastName,
        address_1: billing.address,
        city: billing.city,
        postcode: billing.postcode,
        country: billing.country,
        email: billing.email,
        phone: billing.phone,
      },
      shipping: {
        first_name: billing.firstName,
        last_name: billing.lastName,
        address_1: billing.address,
        city: billing.city,
        postcode: billing.postcode,
        country: billing.country,
      },
      line_items: cartItems.map((item) => ({
        product_id: isNaN(Number(item.product.id)) ? 99 : Number(item.product.id), // If dummy string, map to dummy ID
        quantity: item.quantity,
        meta_data: [
          ...(item.selectedColor ? [{ key: 'Color', value: item.selectedColor }] : []),
          ...(item.selectedSize ? [{ key: 'Size', value: item.selectedSize }] : []),
        ],
      })),
      coupon_lines: discountPercent > 0 ? [{ code: couponCode || 'BIXBANG20' }] : [],
    };

    if (wcConnected && !wcCredentials.isSimulated) {
      // LIVE WOOCOMMERCE SYNCED SUBMISSION
      try {
        const logId = `log-${Date.now()}`;
        onAddLog({
          id: logId,
          timestamp: new Date().toLocaleTimeString(),
          method: 'POST',
          endpoint: '/orders',
          status: 100, // pending
          payload: JSON.stringify(woocommerceOrderPayload, null, 2),
        });

        const headers: any = {
          'Content-Type': 'application/json',
          'x-wc-url': wcCredentials.url,
          'x-wc-key': wcCredentials.consumerKey,
          'x-wc-secret': wcCredentials.consumerSecret,
        };

        const response = await fetch('/api/woocommerce/orders', {
          method: 'POST',
          headers,
          body: JSON.stringify(woocommerceOrderPayload),
        });

        const data = await response.json();

        if (response.ok) {
          onAddLog({
            id: `log-res-${Date.now()}`,
            timestamp: new Date().toLocaleTimeString(),
            method: 'POST',
            endpoint: `/orders (Response for ${logId})`,
            status: response.status,
            response: JSON.stringify(data, null, 2),
          });

          const completedOrder: Order = {
            id: String(data.id),
            items: cartItems,
            billing,
            subtotal,
            shipping: shippingCost,
            total: totalCost,
            status: 'completed',
            date: new Date().toLocaleDateString(),
          };

          setCreatedOrder({
            id: data.id,
            status: data.status,
            total: data.total,
            currency: data.currency,
            viewUrl: `${wcCredentials.url}/wp-admin/post.php?post=${data.id}&action=edit`,
          });

          onOrderCompleted(completedOrder);
          setStep(3);
        } else {
          onAddLog({
            id: `log-err-${Date.now()}`,
            timestamp: new Date().toLocaleTimeString(),
            method: 'POST',
            endpoint: `/orders (Error for ${logId})`,
            status: response.status,
            response: JSON.stringify(data, null, 2),
          });

          setErrorMsg(data.message || 'WooCommerce API refused connection. Standard fallback activated.');
          // Activate sandbox backup
          activateFallbackOrder();
        }
      } catch (err: any) {
        setErrorMsg(`Network failed: ${err.message}. Generating Local Order fallback...`);
        activateFallbackOrder();
      }
    } else {
      // SIMULATED / DEMO MODE SUBMISSION
      setTimeout(() => {
        activateFallbackOrder();
      }, 1500);
    }
  };

  const activateFallbackOrder = () => {
    const mockId = Math.floor(10000 + Math.random() * 90000);
    const completedOrder: Order = {
      id: `BXB-${mockId}`,
      items: cartItems,
      billing,
      subtotal,
      shipping: shippingCost,
      total: totalCost,
      status: 'completed',
      date: new Date().toLocaleDateString(),
    };

    // Log the simulation
    onAddLog({
      id: `log-sim-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString(),
      method: 'POST',
      endpoint: '/orders [Simulated Sync Node]',
      status: 201,
      payload: JSON.stringify({
        simulation: 'sandbox_order_hook',
        mock_id: mockId,
        checkout_details: completedOrder,
      }, null, 2),
    });

    setCreatedOrder({
      id: `BXB-${mockId}`,
      status: 'processing',
      total: totalCost.toFixed(2),
      currency: 'PKR',
      simulated: true,
    });

    onOrderCompleted(completedOrder);
    setLoading(false);
    setStep(3);
  };

  const handleCopyText = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
      {/* Background click closes modal only if not loading */}
      <div className="absolute inset-0 cursor-pointer" onClick={() => !loading && onClose()} />

      {/* Main card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        className="relative bg-white w-full max-w-3xl rounded-sm shadow-2xl z-10 flex flex-col max-h-[90vh]"
      >
        {/* Header bar */}
        <div className="p-6 border-b border-neutral-100 flex items-center justify-between">
          <h2 className="text-sm font-bold tracking-widest text-neutral-950 uppercase flex items-center">
            <CreditCard className="h-4 w-4 mr-2" />
            <span>Secure Checkout</span>
          </h2>
          <button
            disabled={loading}
            onClick={onClose}
            className="p-1.5 rounded-full text-neutral-400 hover:text-black transition-colors disabled:opacity-30"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Progress Timeline Header */}
        {step < 3 && (
          <div className="flex bg-neutral-50 px-6 py-3 border-b border-neutral-100 justify-center space-x-8 text-[10px] font-bold uppercase tracking-wider text-neutral-400">
            <span className={`${step === 1 ? 'text-black border-b border-black' : 'text-neutral-500'}`}>
              1. Address
            </span>
            <ChevronRight className="h-3 w-3 self-center text-neutral-300" />
            <span className={`${step === 2 ? 'text-black border-b border-black' : 'text-neutral-500'}`}>
              2. Payment & Sync
            </span>
          </div>
        )}

        {/* Form Body - Scrollable Container */}
        <div className="flex-1 overflow-y-auto p-6 text-left">
          {errorMsg && (
            <div className="mb-6 p-4 rounded-sm bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start space-x-2">
              <ShieldAlert className="h-4.5 w-4.5 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {step === 1 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Left Form: Fields */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-neutral-900 uppercase tracking-widest pb-2 border-b border-neutral-100">
                  Billing Details
                </h3>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest block mb-1">
                      First Name *
                    </label>
                    <input
                      type="text"
                      value={billing.firstName}
                      onChange={(e) => setBilling({ ...billing, firstName: e.target.value })}
                      className="w-full text-xs bg-neutral-50 border border-neutral-200 rounded-sm py-2 px-3 focus:outline-none focus:ring-1 focus:ring-neutral-950"
                    />
                    {formErrors.firstName && <span className="text-[9px] text-red-500 mt-0.5 block">{formErrors.firstName}</span>}
                  </div>
                  <div>
                    <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest block mb-1">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      value={billing.lastName}
                      onChange={(e) => setBilling({ ...billing, lastName: e.target.value })}
                      className="w-full text-xs bg-neutral-50 border border-neutral-200 rounded-sm py-2 px-3 focus:outline-none focus:ring-1 focus:ring-neutral-950"
                    />
                    {formErrors.lastName && <span className="text-[9px] text-red-500 mt-0.5 block">{formErrors.lastName}</span>}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest block mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={billing.email}
                      onChange={(e) => setBilling({ ...billing, email: e.target.value })}
                      className="w-full text-xs bg-neutral-50 border border-neutral-200 rounded-sm py-2 px-3 focus:outline-none focus:ring-1 focus:ring-neutral-950"
                    />
                    {formErrors.email && <span className="text-[9px] text-red-500 mt-0.5 block">{formErrors.email}</span>}
                  </div>
                  <div>
                    <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest block mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      value={billing.phone}
                      onChange={(e) => setBilling({ ...billing, phone: e.target.value })}
                      className="w-full text-xs bg-neutral-50 border border-neutral-200 rounded-sm py-2 px-3 focus:outline-none focus:ring-1 focus:ring-neutral-950"
                    />
                    {formErrors.phone && <span className="text-[9px] text-red-500 mt-0.5 block">{formErrors.phone}</span>}
                  </div>
                </div>

                <div>
                  <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest block mb-1">
                    Street Address *
                  </label>
                  <input
                    type="text"
                    placeholder="House number and street name"
                    value={billing.address}
                    onChange={(e) => setBilling({ ...billing, address: e.target.value })}
                    className="w-full text-xs bg-neutral-50 border border-neutral-200 rounded-sm py-2 px-3 focus:outline-none focus:ring-1 focus:ring-neutral-950"
                  />
                  {formErrors.address && <span className="text-[9px] text-red-500 mt-0.5 block">{formErrors.address}</span>}
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="col-span-2">
                    <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest block mb-1">
                      City *
                    </label>
                    <input
                      type="text"
                      value={billing.city}
                      onChange={(e) => setBilling({ ...billing, city: e.target.value })}
                      className="w-full text-xs bg-neutral-50 border border-neutral-200 rounded-sm py-2 px-3 focus:outline-none focus:ring-1 focus:ring-neutral-950"
                    />
                    {formErrors.city && <span className="text-[9px] text-red-500 mt-0.5 block">{formErrors.city}</span>}
                  </div>
                  <div>
                    <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest block mb-1">
                      Postcode *
                    </label>
                    <input
                      type="text"
                      value={billing.postcode}
                      onChange={(e) => setBilling({ ...billing, postcode: e.target.value })}
                      className="w-full text-xs bg-neutral-50 border border-neutral-200 rounded-sm py-2 px-3 focus:outline-none focus:ring-1 focus:ring-neutral-950"
                    />
                    {formErrors.postcode && <span className="text-[9px] text-red-500 mt-0.5 block">{formErrors.postcode}</span>}
                  </div>
                </div>

                <div>
                  <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest block mb-1">
                    Country *
                  </label>
                  <select
                    value={billing.country}
                    onChange={(e) => setBilling({ ...billing, country: e.target.value })}
                    className="w-full text-xs bg-neutral-50 border border-neutral-200 rounded-sm py-2 px-3 focus:outline-none focus:ring-1 focus:ring-neutral-950 cursor-pointer"
                  >
                    <option value="United States">United States</option>
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="Germany">Germany</option>
                    <option value="Japan">Japan</option>
                    <option value="Canada">Canada</option>
                    <option value="Australia">Australia</option>
                  </select>
                </div>
              </div>

              {/* Right Col: Cart Summary */}
              <div className="bg-neutral-50 p-6 rounded-sm border border-neutral-150 h-fit flex flex-col">
                <h3 className="text-xs font-bold text-neutral-900 uppercase tracking-widest pb-2 border-b border-neutral-200">
                  Your Order
                </h3>

                {/* Items loop */}
                <div className="space-y-4 max-h-48 overflow-y-auto my-4 pr-1">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex justify-between items-center text-xs">
                      <div className="min-w-0 flex-1 pr-4">
                        <span className="font-semibold text-neutral-900 uppercase">{item.product.name}</span>
                        <span className="text-neutral-500 font-mono text-[10px] ml-1.5">x{item.quantity}</span>
                        {(item.selectedColor || item.selectedSize) && (
                          <p className="text-[9px] text-neutral-400 mt-0.5">
                            {item.selectedColor && `Color: ${item.selectedColor}`}
                            {item.selectedSize && ` Size: ${item.selectedSize}`}
                          </p>
                        )}
                      </div>
                      <span className="font-semibold text-neutral-900 font-mono shrink-0">
                        PKR {(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Totals */}
                <div className="border-t border-neutral-200 pt-4 space-y-2.5 text-xs">
                  <div className="flex justify-between text-neutral-600">
                    <span>Subtotal</span>
                    <span className="font-mono">PKR {subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-neutral-600">
                    <span>Shipping</span>
                    <span>{shippingCost === 0 ? 'FREE' : `PKR ${shippingCost.toFixed(2)}`}</span>
                  </div>
                  {discountPercent > 0 && (
                    <div className="flex justify-between text-emerald-700 font-semibold bg-emerald-50 p-1.5 rounded-sm">
                      <span>Promo Discount ({discountPercent}%)</span>
                      <span className="font-mono">-PKR {discountAmount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm font-bold text-neutral-950 border-t border-neutral-200 pt-3">
                    <span>Order Total</span>
                    <span className="font-mono text-base">PKR {totalCost.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fade-in">
              {/* Payment details */}
              <div className="space-y-4 text-left">
                <h3 className="text-xs font-bold text-neutral-900 uppercase tracking-widest pb-2 border-b border-neutral-100">
                  Payment Details
                </h3>

                <div className="rounded bg-neutral-50 p-3.5 border border-neutral-200 text-xs text-neutral-600 flex items-start space-x-2.5 mb-2">
                  <CheckCircle2 className="h-4.5 w-4.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    Your billing address is successfully validated. Enter any mock debit card details below to finalize the transaction.
                  </span>
                </div>

                <div>
                  <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest block mb-1">
                    Cardholder Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. John Doe"
                    defaultValue={`${billing.firstName} ${billing.lastName}`}
                    className="w-full text-xs bg-neutral-50 border border-neutral-200 rounded-sm py-2 px-3 focus:outline-none focus:ring-1 focus:ring-neutral-950"
                  />
                </div>

                <div>
                  <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest block mb-1">
                    Card Number *
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      maxLength={19}
                      placeholder="XXXX XXXX XXXX XXXX"
                      value={cardNum}
                      onChange={(e) => setCardNum(e.target.value.replace(/[^\d]/g, '').replace(/(.{4})/g, '$1 ').trim())}
                      className="w-full text-xs bg-neutral-50 border border-neutral-200 rounded-sm py-2 pl-3 pr-10 focus:outline-none focus:ring-1 focus:ring-neutral-950 font-mono"
                    />
                    <CreditCard className="absolute right-3 top-2.5 h-4 w-4 text-neutral-400" />
                  </div>
                  {formErrors.cardNum && <span className="text-[9px] text-red-500 mt-0.5 block">{formErrors.cardNum}</span>}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest block mb-1">
                      Expiry Date *
                    </label>
                    <input
                      type="text"
                      maxLength={5}
                      placeholder="MM/YY"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      className="w-full text-xs bg-neutral-50 border border-neutral-200 rounded-sm py-2 px-3 focus:outline-none focus:ring-1 focus:ring-neutral-950 font-mono"
                    />
                    {formErrors.expiry && <span className="text-[9px] text-red-500 mt-0.5 block">{formErrors.expiry}</span>}
                  </div>
                  <div>
                    <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest block mb-1">
                      CVC *
                    </label>
                    <input
                      type="password"
                      maxLength={3}
                      placeholder="123"
                      value={cardCVC}
                      onChange={(e) => setCardCVC(e.target.value.replace(/[^\d]/g, ''))}
                      className="w-full text-xs bg-neutral-50 border border-neutral-200 rounded-sm py-2 px-3 focus:outline-none focus:ring-1 focus:ring-neutral-950 font-mono"
                    />
                    {formErrors.cvc && <span className="text-[9px] text-red-500 mt-0.5 block">{formErrors.cvc}</span>}
                  </div>
                </div>
              </div>

              {/* Promo code + sync parameters */}
              <div className="flex flex-col justify-between space-y-6">
                {/* Promo application block */}
                <div className="bg-neutral-50 p-6 rounded-sm border border-neutral-150">
                  <h4 className="text-xs font-bold text-neutral-900 uppercase tracking-widest mb-3">
                    Have a promo coupon?
                  </h4>
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      placeholder="BIXBANG20"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="flex-1 bg-white text-xs border border-neutral-200 rounded-sm py-2 px-3 focus:outline-none"
                    />
                    <button
                      onClick={applyCoupon}
                      className="bg-black hover:bg-neutral-800 text-white text-[10px] font-bold tracking-widest uppercase px-4 py-2 rounded-sm transition-colors"
                    >
                      Apply
                    </button>
                  </div>
                  {couponSuccess && (
                    <span className="text-[10px] font-semibold text-emerald-800 block mt-2">
                      Coupon Applied successfully: 20% Discount saved.
                    </span>
                  )}
                </div>

                {/* WooCommerce sync info card */}
                <div className="bg-neutral-900 text-neutral-300 p-6 rounded-sm flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center space-x-2">
                      <div className={`h-2.5 w-2.5 rounded-full ${wcConnected ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                      <span className="text-[10px] font-bold text-white uppercase tracking-widest">
                        {wcConnected ? 'Active WordPress Node Connected' : 'Simulated Sandbox Mode'}
                      </span>
                    </div>
                    <p className="text-[11px] text-neutral-400 mt-3 leading-relaxed">
                      {wcConnected
                        ? `On clicking submit, this client-side node will securely compile your invoice and trigger a POST /orders request through the server-side basic-auth proxy directed to: ${wcCredentials.url}.`
                        : 'No active WooCommerce API has been registered. The order will be registered on local states, mimicking identical REST API schemas and webhook structures.'}
                    </p>
                  </div>

                  <div className="border-t border-neutral-800 pt-4 mt-4 flex items-center space-x-2.5 text-[9px] font-mono uppercase text-neutral-500">
                    <FileCode2 className="h-4 w-4 text-neutral-600" />
                    <span>Schema Version: REST v3 standard</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 3 && createdOrder && (
            <div className="py-8 text-center max-w-md mx-auto space-y-6">
              <div className="inline-flex rounded-full bg-emerald-50 p-4 border border-emerald-100">
                <CheckCircle2 className="h-10 w-10 text-emerald-600" />
              </div>

              <div>
                <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-widest bg-emerald-100/50 py-1 px-2.5 rounded-sm">
                  {createdOrder.simulated ? 'DEMO SYNC SUCCESSFUL' : 'LIVE SYNC COMPLETE'}
                </span>
                <h3 className="mt-3 text-lg font-bold text-neutral-900 uppercase tracking-wide">
                  Order Successfully Placed!
                </h3>
                <p className="text-xs text-neutral-500 mt-2 leading-relaxed">
                  Thank you, <span className="font-semibold text-neutral-950">{billing.firstName}</span>. Your order has been registered and synced. An invoice confirmation email has been dispatched.
                </p>
              </div>

              {/* Order summary table */}
              <div className="rounded border border-neutral-100 bg-neutral-50 p-5 space-y-3.5 text-xs text-left">
                <div className="flex justify-between">
                  <span className="text-neutral-500 uppercase font-bold text-[9px]">WooCommerce Order ID</span>
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-neutral-950 font-mono">{createdOrder.id}</span>
                    <button
                      onClick={() => handleCopyText(String(createdOrder.id))}
                      className="p-1 text-neutral-400 hover:text-black hover:bg-neutral-200 rounded transition-colors"
                      title="Copy Order ID"
                    >
                      <Copy className="h-3 w-3" />
                    </button>
                  </div>
                </div>

                <div className="flex justify-between">
                  <span className="text-neutral-500 uppercase font-bold text-[9px]">Total Synced Charge</span>
                  <span className="font-bold text-neutral-950 font-mono">
                    PKR {Number(createdOrder.total).toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-neutral-500 uppercase font-bold text-[9px]">Status</span>
                  <span className="font-bold text-emerald-800 uppercase tracking-widest text-[9px]">
                    {createdOrder.status || 'processing'}
                  </span>
                </div>

                {!createdOrder.simulated && createdOrder.viewUrl && (
                  <div className="border-t border-neutral-200/50 pt-3 mt-3">
                    <a
                      href={createdOrder.viewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] text-neutral-700 hover:text-black font-bold uppercase tracking-wider underline flex items-center justify-center"
                    >
                      View Live WordPress Order Post →
                    </a>
                  </div>
                )}
              </div>

              <div className="pt-2">
                <button
                  onClick={onClose}
                  className="bg-neutral-950 hover:bg-black text-white text-[10px] font-bold tracking-widest uppercase px-8 py-3 rounded-sm transition-colors"
                >
                  Return to Storefront
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer actions step controls */}
        {step < 3 && (
          <div className="p-6 border-t border-neutral-100 bg-neutral-50 flex items-center justify-between">
            {step === 2 ? (
              <button
                disabled={loading}
                onClick={() => setStep(1)}
                className="text-xs font-bold text-neutral-600 uppercase tracking-widest hover:text-black transition-colors disabled:opacity-30"
              >
                Back to Address
              </button>
            ) : (
              <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest">
                Step 1 of 2
              </span>
            )}

            {step === 1 ? (
              <button
                onClick={handleNextStep}
                className="flex items-center space-x-2 bg-neutral-950 hover:bg-black text-white text-xs font-bold tracking-widest uppercase py-3 px-6 rounded-sm shadow-xs transition-colors"
              >
                <span>Continue to Payment</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                disabled={loading}
                onClick={submitOrder}
                className="flex items-center justify-center space-x-2.5 bg-neutral-950 hover:bg-black text-white text-xs font-bold tracking-widest uppercase py-3.5 px-8 rounded-sm shadow-xs transition-all disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    <span>Processing & Syncing Order...</span>
                  </>
                ) : (
                  <>
                    <span>Confirm & Pay PKR {totalCost.toFixed(2)}</span>
                  </>
                )}
              </button>
            )}
          </div>
        )}
      </motion.div>
    </div>
  );
}
