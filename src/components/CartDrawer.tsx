import React, { useState } from "react";
import { useStore } from "../context/StoreContext";
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight, ShieldCheck, Tag, MessageCircle, Gift } from "lucide-react";

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateCartQuantity,
    removeFromCart,
    cartSubtotal,
    cartTotal,
    discountAmount,
    couponCode,
    applyCoupon,
    removeCoupon,
    openWhatsAppOrder,
    showToast,
  } = useStore();

  const [inputCoupon, setInputCoupon] = useState("");
  const [showCheckoutForm, setShowCheckoutForm] = useState(false);

  // Address fields
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [pincode, setPincode] = useState("");
  const [cityState, setCityState] = useState("");
  const [orderNotes, setOrderNotes] = useState("");
  const [giftNote, setGiftNote] = useState("");

  if (!isCartOpen) return null;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputCoupon.trim()) return;
    const success = applyCoupon(inputCoupon.trim());
    if (success) {
      setInputCoupon("");
    }
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone || !customerAddress || !pincode) {
      showToast("Please fill in Name, Phone, Address, and Pincode.");
      return;
    }

    const addressDetails = {
      name: customerName,
      phone: customerPhone,
      address: customerAddress,
      pincode,
      cityState,
      notes: orderNotes,
      giftNote,
    };

    openWhatsAppOrder("cart_checkout", { addressDetails });
    setIsCartOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity animate-fadeIn"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FAF8F5] shadow-2xl flex flex-col justify-between border-l border-[#F3EFEA] relative">
          
          {/* Header */}
          <div className="p-5 border-b border-[#F3EFEA] flex items-center justify-between bg-[#1B3B2B] text-[#FAF8F5]">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="w-5 h-5 text-[#C5A059]" />
              <h3 className="font-serif font-bold text-lg">Your Cart</h3>
              <span className="text-xs bg-[#2A533E] text-[#C5A059] px-2 py-0.5 rounded-full font-bold">
                {cart.reduce((sum, item) => sum + item.quantity, 0)} items
              </span>
            </div>

            <button
              onClick={() => setIsCartOpen(false)}
              className="p-1.5 rounded-full hover:bg-[#2A533E] text-[#FAF8F5]/80 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Content Area */}
          <div className="flex-1 overflow-y-auto p-5 space-y-6">
            {cart.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 bg-[#F3EFEA] rounded-full flex items-center justify-center mx-auto text-[#1B3B2B]">
                  <ShoppingBag className="w-8 h-8 opacity-40" />
                </div>
                <h4 className="font-serif text-lg font-bold text-[#1B3B2B]">
                  Your cart is currently empty
                </h4>
                <p className="text-xs text-[#1F2421]/60 max-w-xs mx-auto">
                  Explore our artisanal handmade soaps, skin remedies, and gift hampers.
                </p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="mt-2 bg-[#1B3B2B] text-[#FAF8F5] text-xs font-bold px-6 py-3 rounded-full uppercase tracking-wider hover:bg-[#12281D] transition-colors cursor-pointer"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              <>
                {/* List of Cart Items */}
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="bg-[#FAF6F0] border border-[#F3EFEA] rounded-xl p-3.5 flex gap-3.5 items-center relative group"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-16 h-16 object-cover rounded-lg border border-[#F3EFEA] bg-white shrink-0"
                        referrerPolicy="no-referrer"
                      />

                      <div className="flex-1 min-w-0 pr-6">
                        <h5 className="font-serif text-xs font-bold text-[#1B3B2B] truncate">
                          {item.product.name}
                        </h5>
                        
                        {item.selectedOption && (
                          <p className="text-[10px] text-[#6B8E7B] truncate">
                            Variant: {item.selectedOption}
                          </p>
                        )}

                        <div className="text-xs font-semibold text-[#1B3B2B] mt-1">
                          ₹{item.product.price}
                        </div>

                        {/* Quantity Controls */}
                        <div className="flex items-center gap-2 mt-2">
                          <div className="flex items-center border border-[#E0D8CE] bg-white rounded-lg overflow-hidden">
                            <button
                              onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                              className="px-2 py-1 text-xs hover:bg-gray-100 text-[#1B3B2B] cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2 text-xs font-bold text-[#1B3B2B]">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                              className="px-2 py-1 text-xs hover:bg-gray-100 text-[#1B3B2B] cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <span className="text-xs font-bold text-[#1B3B2B]">
                            = ₹{item.product.price * item.quantity}
                          </span>
                        </div>
                      </div>

                      {/* Remove item */}
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="absolute top-3 right-3 text-gray-400 hover:text-red-600 transition-colors cursor-pointer p-1"
                        title="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Coupon Code Input */}
                <div className="bg-[#FAF6F0] p-4 rounded-xl border border-[#F3EFEA] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#1B3B2B] flex items-center gap-1.5">
                      <Tag className="w-3.5 h-3.5 text-[#C5A059]" />
                      <span>Discount Coupon</span>
                    </span>
                    {couponCode && (
                      <button
                        onClick={removeCoupon}
                        className="text-[10px] text-red-600 font-bold hover:underline"
                      >
                        Remove ({couponCode})
                      </button>
                    )}
                  </div>

                  {!couponCode ? (
                    <form onSubmit={handleApplyCoupon} className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Try WELCOME10 or FLAT50"
                        value={inputCoupon}
                        onChange={(e) => setInputCoupon(e.target.value)}
                        className="flex-1 bg-white border border-[#E0D8CE] rounded-lg px-3 py-1.5 text-xs text-[#1F2421] uppercase font-mono focus:outline-none focus:border-[#1B3B2B]"
                      />
                      <button
                        type="submit"
                        className="bg-[#1B3B2B] text-[#FAF8F5] px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-[#12281D] cursor-pointer"
                      >
                        Apply
                      </button>
                    </form>
                  ) : (
                    <p className="text-xs text-emerald-800 font-semibold bg-emerald-50 p-2 rounded border border-emerald-200">
                      Coupon "{couponCode}" applied successfully!
                    </p>
                  )}
                </div>

                {/* Gift Note Toggle */}
                <div className="bg-[#FAF6F0] p-4 rounded-xl border border-[#F3EFEA] space-y-2">
                  <span className="text-xs font-bold text-[#1B3B2B] flex items-center gap-1.5">
                    <Gift className="w-3.5 h-3.5 text-[#C5A059]" />
                    <span>Gift Note or Special Instructions</span>
                  </span>
                  <textarea
                    rows={2}
                    placeholder="Write a greeting card message or request specific ribbon colors..."
                    value={giftNote}
                    onChange={(e) => setGiftNote(e.target.value)}
                    className="w-full bg-white border border-[#E0D8CE] rounded-lg p-2.5 text-xs text-[#1F2421] focus:outline-none focus:border-[#1B3B2B]"
                  />
                </div>

                {/* Checkout Address Form */}
                {showCheckoutForm ? (
                  <div className="bg-[#FAF6F0] p-4 rounded-xl border border-[#C5A059]/40 space-y-3 animate-fadeIn">
                    <div className="flex items-center justify-between">
                      <h4 className="font-serif text-xs font-bold uppercase tracking-wider text-[#1B3B2B]">
                        Delivery Information
                      </h4>
                      <button
                        type="button"
                        onClick={() => setShowCheckoutForm(false)}
                        className="text-[11px] text-[#C5A059] font-bold hover:underline"
                      >
                        ← Edit Cart
                      </button>
                    </div>

                    <form onSubmit={handleCheckoutSubmit} className="space-y-2.5">
                      <div>
                        <label className="text-[10px] font-bold uppercase text-[#1B3B2B] block mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Priya Sharma"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          className="w-full bg-white border border-[#E0D8CE] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#1B3B2B]"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-[10px] font-bold uppercase text-[#1B3B2B] block mb-1">
                            WhatsApp Phone *
                          </label>
                          <input
                            type="tel"
                            required
                            placeholder="+91 9876543210"
                            value={customerPhone}
                            onChange={(e) => setCustomerPhone(e.target.value)}
                            className="w-full bg-white border border-[#E0D8CE] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#1B3B2B]"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] font-bold uppercase text-[#1B3B2B] block mb-1">
                            Pincode *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. 500001"
                            value={pincode}
                            onChange={(e) => setPincode(e.target.value)}
                            className="w-full bg-white border border-[#E0D8CE] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#1B3B2B]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-[10px] font-bold uppercase text-[#1B3B2B] block mb-1">
                          Delivery Address (Flat / House No, Street) *
                        </label>
                        <textarea
                          rows={2}
                          required
                          placeholder="House No, Building Name, Street, Landmark..."
                          value={customerAddress}
                          onChange={(e) => setCustomerAddress(e.target.value)}
                          className="w-full bg-white border border-[#E0D8CE] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#1B3B2B]"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-bold uppercase text-[#1B3B2B] block mb-1">
                          City & State
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Hyderabad, Telangana"
                          value={cityState}
                          onChange={(e) => setCityState(e.target.value)}
                          className="w-full bg-white border border-[#E0D8CE] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#1B3B2B]"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white py-3 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-md transition-colors mt-3"
                      >
                        <MessageCircle className="w-4 h-4 fill-white" />
                        <span>Send Order on WhatsApp Now</span>
                      </button>
                    </form>
                  </div>
                ) : (
                  <button
                    onClick={() => setShowCheckoutForm(true)}
                    className="w-full bg-[#1B3B2B] hover:bg-[#12281D] text-[#FAF8F5] py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-md transition-colors"
                  >
                    <span>Proceed to Delivery Info</span>
                    <ArrowRight className="w-4 h-4 text-[#C5A059]" />
                  </button>
                )}
              </>
            )}
          </div>

          {/* Footer Subtotal Bar */}
          {cart.length > 0 && (
            <div className="p-5 border-t border-[#F3EFEA] bg-white space-y-3">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-[#1F2421]/70">
                  <span>Subtotal</span>
                  <span>₹{cartSubtotal}</span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-medium">
                    <span>Discount ({couponCode})</span>
                    <span>- ₹{discountAmount}</span>
                  </div>
                )}

                <div className="flex justify-between text-[#1F2421]/70">
                  <span>Standard Pan-India Courier</span>
                  <span className="text-emerald-800 font-bold">FREE / Calculated on WhatsApp</span>
                </div>

                <div className="flex justify-between font-serif text-base font-bold text-[#1B3B2B] pt-2 border-t border-[#F3EFEA]">
                  <span>Total Payable</span>
                  <span className="text-[#1B3B2B]">₹{cartTotal}</span>
                </div>
              </div>

              <div className="flex items-center justify-center gap-1.5 text-[10px] text-[#6B8E7B] pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>100% Secure WhatsApp Ordering • Direct Boutique Communication</span>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
