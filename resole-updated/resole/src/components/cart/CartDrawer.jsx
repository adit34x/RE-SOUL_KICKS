import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { Link } from 'react-router-dom';

export default function CartDrawer() {
  const isCartOpen = useStore((s) => s.isCartOpen);
  const setCartOpen = useStore((s) => s.setCartOpen);
  const cart = useStore((s) => s.cart);
  const removeFromCart = useStore((s) => s.removeFromCart);
  const updateCartQuantity = useStore((s) => s.updateCartQuantity);
  const clearCart = useStore((s) => s.clearCart);
  const getCartTotal = useStore((s) => s.getCartTotal);
  const addToast = useStore((s) => s.addToast);
  const addOrder = useStore((s) => s.addOrder);

  const [checkoutStep, setCheckoutStep] = useState('cart'); // 'cart' | 'shipping' | 'confirm'
  const [isProcessing, setIsProcessing] = useState(false);
  const [shippingInfo, setShippingInfo] = useState({
    name: 'Sneaker Head',
    email: 'alex@resole.club',
    phone: '+91 98765 43210',
    address: 'Flat 402, Skyline Residency, Bandra West',
    city: 'Mumbai',
    pincode: '400050',
    state: 'Maharashtra',
  });

  const subtotal = getCartTotal();
  const shippingFee = subtotal >= 5000 || subtotal === 0 ? 0 : 249;
  const inspectionFee = cart.some((i) => i.inspected) ? 0 : 99;
  const grandTotal = subtotal + shippingFee + inspectionFee;

  const handleInputChange = (e) => {
    setShippingInfo({ ...shippingInfo, [e.target.name]: e.target.value });
  };

  const handleCompleteOrder = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setCheckoutStep('confirm');
      addToast('Order confirmed! Check your email.', 'success');
      const orderId = `RS-${Math.floor(100000 + Math.random() * 900000)}`;
      addOrder({
        id: orderId,
        date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
        status: 'AUTHENTICATED & DISPATCHED',
        statusColor: 'text-acid',
        item: cart[0]?.name || 'RE:SOLE Rotation Order',
        size: cart[0]?.selectedSize ? `UK ${cart[0].selectedSize}` : 'Standard',
        price: grandTotal,
        image: cart[0]?.images?.[0] || cart[0]?.image || '/images/products/dunk-low-panda-002-1.jpg',
      });
    }, 1200);
  };

  const resetAndClose = () => {
    if (checkoutStep === 'confirm') {
      clearCart();
      setCheckoutStep('cart');
    }
    setCartOpen(false);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={resetAndClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />

          {/* Drawer Container */}
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="w-screen max-w-md bg-obsidian border-l border-midgray shadow-2xl flex flex-col justify-between"
            >
              {/* Header */}
              <div className="p-6 border-b border-midgray flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <ShoppingBag className="text-acid" size={22} />
                  <h2 className="font-display font-bold text-lg tracking-wide text-white">
                    {checkoutStep === 'cart' && 'YOUR ROTATION'}
                    {checkoutStep === 'shipping' && 'DELIVERY DETAILS'}
                    {checkoutStep === 'confirm' && 'CONFIRMED'}
                  </h2>
                  <span className="font-mono text-xs px-2 py-0.5 rounded-full bg-darkgray text-silver border border-midgray">
                    {cart.length} {cart.length === 1 ? 'PAIR' : 'PAIRS'}
                  </span>
                </div>
                <button
                  onClick={resetAndClose}
                  className="p-2 text-silver hover:text-white rounded-lg hover:bg-darkgray transition-colors"
                  aria-label="Close cart"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Body */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {/* EMPTY STATE */}
                {cart.length === 0 && checkoutStep !== 'confirm' && (
                  <div className="h-full flex flex-col items-center justify-center text-center py-16 space-y-4">
                    <div className="w-16 h-16 rounded-2xl bg-darkgray border border-midgray flex items-center justify-center text-silver">
                      <ShoppingBag size={32} />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-display font-bold text-xl text-white">
                        THIS CART IS DRY.
                      </h3>
                      <p className="text-sm text-silver max-w-xs">
                        No heat in the chamber yet. Find your next pair in the marketplace.
                      </p>
                    </div>
                    <Link
                      to="/shop"
                      onClick={() => setCartOpen(false)}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-acid text-obsidian font-display font-bold text-sm tracking-wide hover:bg-acid-dark transition-colors"
                    >
                      EXPLORE THE MARKETPLACE
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                )}

                {/* CART ITEMS STEP */}
                {checkoutStep === 'cart' && cart.length > 0 && (
                  <div className="space-y-4 divide-y divide-midgray/40">
                    {cart.map((item, index) => (
                      <div key={`${item.id}-${item.selectedSize || index}`} className="pt-4 first:pt-0 flex gap-4">
                        <img
                          src={item.images?.[0] || item.image}
                          alt={item.name}
                          className="w-20 h-20 rounded-xl object-cover bg-darkgray border border-midgray shrink-0"
                        />
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <h4 className="font-display font-semibold text-sm text-white truncate">
                                {item.name}
                              </h4>
                              <button
                                onClick={() => removeFromCart(item.id, item.selectedSize)}
                                className="text-silver hover:text-cherry transition-colors p-1"
                                aria-label="Remove item"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                            <p className="font-mono text-xs text-silver mt-0.5">
                              {item.brand || 'RE:SOLE CARE'} • Size: UK {item.selectedSize || 'Standard'}
                            </p>
                          </div>

                          <div className="flex items-center justify-between mt-3">
                            <div className="flex items-center border border-midgray rounded-lg bg-darkgray">
                              <button
                                onClick={() => updateCartQuantity(item.id, item.selectedSize, item.quantity - 1)}
                                className="p-1 hover:text-acid text-silver transition-colors"
                              >
                                <Minus size={14} />
                              </button>
                              <span className="font-mono text-xs px-2.5 text-white font-medium">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateCartQuantity(item.id, item.selectedSize, item.quantity + 1)}
                                className="p-1 hover:text-acid text-silver transition-colors"
                              >
                                <Plus size={14} />
                              </button>
                            </div>
                            <span className="font-mono font-bold text-sm text-acid">
                              ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* SHIPPING DETAILS STEP */}
                {checkoutStep === 'shipping' && (
                  <div className="space-y-4">
                    <div className="p-3 bg-acid/10 border border-acid/30 rounded-xl flex items-start gap-2.5">
                      <ShieldCheck className="text-acid shrink-0 mt-0.5" size={18} />
                      <p className="text-xs text-silver">
                        <strong className="text-white">DEMO CHECKOUT:</strong> Simulated checkout with complete order flow. No actual payment card will be charged.
                      </p>
                    </div>

                    <div className="space-y-3 font-mono text-xs">
                      <div>
                        <label className="text-silver block mb-1">FULL NAME</label>
                        <input
                          type="text"
                          name="name"
                          value={shippingInfo.name}
                          onChange={handleInputChange}
                          className="w-full bg-darkgray border border-midgray rounded-lg px-3 py-2 text-white focus:outline-none focus:border-acid"
                        />
                      </div>
                      <div>
                        <label className="text-silver block mb-1">EMAIL FOR RECEIPT</label>
                        <input
                          type="email"
                          name="email"
                          value={shippingInfo.email}
                          onChange={handleInputChange}
                          className="w-full bg-darkgray border border-midgray rounded-lg px-3 py-2 text-white focus:outline-none focus:border-acid"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-silver block mb-1">PHONE NUMBER</label>
                          <input
                            type="text"
                            name="phone"
                            value={shippingInfo.phone}
                            onChange={handleInputChange}
                            className="w-full bg-darkgray border border-midgray rounded-lg px-3 py-2 text-white focus:outline-none focus:border-acid"
                          />
                        </div>
                        <div>
                          <label className="text-silver block mb-1">PINCODE</label>
                          <input
                            type="text"
                            name="pincode"
                            value={shippingInfo.pincode}
                            onChange={handleInputChange}
                            className="w-full bg-darkgray border border-midgray rounded-lg px-3 py-2 text-white focus:outline-none focus:border-acid"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="text-silver block mb-1">DELIVERY ADDRESS</label>
                        <textarea
                          name="address"
                          rows={2}
                          value={shippingInfo.address}
                          onChange={handleInputChange}
                          className="w-full bg-darkgray border border-midgray rounded-lg px-3 py-2 text-white focus:outline-none focus:border-acid resize-none"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* ORDER CONFIRMATION STEP */}
                {checkoutStep === 'confirm' && (
                  <div className="text-center py-8 space-y-5">
                    <div className="w-16 h-16 rounded-full bg-acid/20 border border-acid mx-auto flex items-center justify-center text-acid">
                      <CheckCircle2 size={36} />
                    </div>
                    <div className="space-y-2">
                      <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-darkgray text-acid border border-acid/30">
                        ORDER #RS-{Math.floor(100000 + Math.random() * 900000)}
                      </span>
                      <h3 className="font-display font-black text-3xl text-white">
                        W PURCHASE.
                      </h3>
                      <p className="text-sm text-silver max-w-xs mx-auto">
                        Your pair is being prepped for authentication and courier dispatch. You just saved a classic from the landfill.
                      </p>
                    </div>

                    <div className="p-4 bg-darkgray rounded-xl border border-midgray text-left text-xs font-mono space-y-2 text-silver">
                      <div className="flex justify-between">
                        <span>Recipient:</span>
                        <span className="text-white">{shippingInfo.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Delivery To:</span>
                        <span className="text-white">{shippingInfo.city}, {shippingInfo.pincode}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tracking Update:</span>
                        <span className="text-acid">Dispatched within 24h</span>
                      </div>
                    </div>

                    <button
                      onClick={resetAndClose}
                      className="w-full py-3.5 rounded-full bg-acid text-obsidian font-display font-bold text-sm tracking-wide hover:bg-acid-dark transition-colors"
                    >
                      CONTINUE BROWSING
                    </button>
                  </div>
                )}
              </div>

              {/* Footer / Summary */}
              {cart.length > 0 && checkoutStep !== 'confirm' && (
                <div className="p-6 border-t border-midgray bg-charcoal/80 space-y-4">
                  {/* Price breakdown */}
                  <div className="space-y-1.5 font-mono text-xs">
                    <div className="flex justify-between text-silver">
                      <span>Rotation Subtotal</span>
                      <span>₹{subtotal.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between text-silver">
                      <span>Inspection & Authentication</span>
                      <span className="text-acid">{inspectionFee === 0 ? 'FREE (Verified)' : `₹${inspectionFee}`}</span>
                    </div>
                    <div className="flex justify-between text-silver">
                      <span>Insured Express Shipping</span>
                      <span>{shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}</span>
                    </div>
                    <div className="pt-2 border-t border-midgray/60 flex justify-between font-bold text-sm text-white">
                      <span>Total Due</span>
                      <span className="text-acid font-mono text-base">₹{grandTotal.toLocaleString('en-IN')}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  {checkoutStep === 'cart' ? (
                    <button
                      onClick={() => setCheckoutStep('shipping')}
                      className="w-full py-4 rounded-full bg-acid text-obsidian font-display font-bold text-sm tracking-wider hover:bg-acid-dark transition-all flex items-center justify-center gap-2 shadow-lg shadow-acid/20"
                    >
                      PROCEED TO CHECKOUT
                      <ArrowRight size={18} />
                    </button>
                  ) : (
                    <div className="flex gap-3">
                      <button
                        onClick={() => setCheckoutStep('cart')}
                        className="px-4 py-3 rounded-full border border-midgray text-silver hover:text-white font-mono text-xs"
                      >
                        BACK
                      </button>
                      <button
                        onClick={handleCompleteOrder}
                        disabled={isProcessing}
                        className="flex-1 py-3.5 rounded-full bg-acid text-obsidian font-display font-bold text-sm tracking-wider hover:bg-acid-dark transition-all flex items-center justify-center gap-2"
                      >
                        {isProcessing ? 'CONFIRMING ORDER...' : 'PLACE ORDER (DEMO)'}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
