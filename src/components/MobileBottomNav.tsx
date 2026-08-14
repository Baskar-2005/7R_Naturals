import React from "react";
import { useStore } from "../context/StoreContext";
import { Home, Store, Gift, ShoppingBag, MessageCircle } from "lucide-react";

export const MobileBottomNav: React.FC = () => {
  const { activeTab, setActiveTab, setSelectedCategory, cart, setIsCartOpen, openWhatsAppOrder } = useStore();
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-t border-[#E8E2D8] px-2 py-1.5 flex items-center justify-around shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
      {/* Home */}
      <button
        onClick={() => {
          setActiveTab("home");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        className={`flex-1 flex flex-col items-center justify-center py-1 cursor-pointer transition-all ${
          activeTab === "home" ? "text-[#1B3B2B] font-bold" : "text-[#1F2421]/60 hover:text-[#1B3B2B]"
        }`}
        id="mobile-nav-home-btn"
      >
        <Home className={`w-5 h-5 ${activeTab === "home" ? "text-[#1B3B2B] stroke-[2.5]" : ""}`} />
        <span className="text-[10px] mt-1 tracking-tight">Home</span>
      </button>

      {/* Shop All */}
      <button
        onClick={() => {
          setActiveTab("shop");
          setSelectedCategory("all");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        className={`flex-1 flex flex-col items-center justify-center py-1 cursor-pointer transition-all ${
          activeTab === "shop" ? "text-[#1B3B2B] font-bold" : "text-[#1F2421]/60 hover:text-[#1B3B2B]"
        }`}
        id="mobile-nav-shop-btn"
      >
        <Store className={`w-5 h-5 ${activeTab === "shop" ? "text-[#1B3B2B] stroke-[2.5]" : ""}`} />
        <span className="text-[10px] mt-1 tracking-tight">Shop</span>
      </button>

      {/* Custom Gift Builder */}
      <button
        onClick={() => {
          setActiveTab("custom-builder");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        className={`flex-1 flex flex-col items-center justify-center py-1 cursor-pointer transition-all ${
          activeTab === "custom-builder" || activeTab === "hampers" ? "text-[#1B3B2B] font-bold" : "text-[#1F2421]/60 hover:text-[#1B3B2B]"
        }`}
        id="mobile-nav-builder-btn"
      >
        <div className="relative">
          <Gift className={`w-5 h-5 ${activeTab === "custom-builder" ? "text-[#C5A059] stroke-[2.5]" : "text-[#C5A059]"}`} />
          <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#C5A059] animate-ping" />
        </div>
        <span className="text-[10px] mt-1 tracking-tight font-medium text-[#C5A059]">Hampers</span>
      </button>

      {/* Cart Drawer Toggle */}
      <button
        onClick={() => setIsCartOpen(true)}
        className="flex-1 flex flex-col items-center justify-center py-1 cursor-pointer text-[#1F2421]/60 hover:text-[#1B3B2B] relative"
        id="mobile-nav-cart-btn"
      >
        <div className="relative">
          <ShoppingBag className="w-5 h-5" />
          {cartCount > 0 && (
            <span className="absolute -top-1.5 -right-2 bg-[#1B3B2B] text-[#FAF8F5] text-[10px] font-bold px-1.5 py-0.2 rounded-full border border-white">
              {cartCount}
            </span>
          )}
        </div>
        <span className="text-[10px] mt-1 tracking-tight">Cart</span>
      </button>

      {/* WhatsApp Action */}
      <button
        onClick={() => openWhatsAppOrder("general_contact")}
        className="flex-1 flex flex-col items-center justify-center py-1 cursor-pointer text-[#25D366] hover:opacity-90 active:scale-95 transition-all"
        id="mobile-nav-whatsapp-btn"
      >
        <MessageCircle className="w-5 h-5 fill-[#25D366] text-white" />
        <span className="text-[10px] mt-1 tracking-tight font-semibold text-[#1B3B2B]">WhatsApp</span>
      </button>
    </nav>
  );
};

