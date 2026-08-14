import React, { useState, useEffect } from "react";
import { useStore } from "../context/StoreContext";
import {
  Search,
  ShoppingBag,
  Heart,
  Menu,
  X,
  MessageCircle,
  Sparkles,
  Settings,
  ChevronRight,
  Gift,
  Leaf
} from "lucide-react";

export const Navbar: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    cart,
    wishlist,
    setIsCartOpen,
    setIsSearchOpen,
    setIsStoreOwnerModalOpen,
    siteConfig,
    setSelectedCategory,
    openWhatsAppOrder
  } = useStore();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalWishlistCount = wishlist.length;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (tab: string, categorySlug?: string) => {
    setActiveTab(tab);
    if (categorySlug !== undefined) {
      setSelectedCategory(categorySlug);
    }
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-[#1B3B2B] text-[#FAF8F5] text-xs font-medium py-2 px-4 text-center tracking-wide flex items-center justify-center gap-2 border-b border-[#2A533E] z-50 relative">
        <Sparkles className="w-3.5 h-3.5 text-[#C5A059] animate-pulse" />
        <span>Pan-India Delivery Available • Thoughtfully Handmade in Small Batches</span>
        <span className="hidden sm:inline-block text-[#C5A059]">•</span>
        <button
          onClick={() => openWhatsAppOrder("general_contact")}
          className="hidden sm:inline-flex items-center gap-1 text-[#C5A059] hover:underline cursor-pointer"
        >
          <MessageCircle className="w-3 h-3" /> Chat on WhatsApp
        </button>
      </div>

      {/* Main Header Sticky Bar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "glass-cream shadow-sm py-3 border-b border-[#F3EFEA]"
            : "bg-[#FAF8F5] py-4 border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* LEFT: Logo & Brand Emblem */}
          <button
            onClick={() => handleNavClick("home")}
            className="flex items-center gap-3 group text-left cursor-pointer"
            id="brand-logo-button"
          >
            {/* Circular Botanical Logo Emblem */}
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#1B3B2B] text-[#FAF8F5] flex items-center justify-center font-serif text-lg font-bold shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#12281D] relative">
              <span className="tracking-tighter">7R</span>
              <Leaf className="w-3 h-3 text-[#C5A059] absolute -bottom-0.5 -right-0.5 bg-[#FAF8F5] rounded-full p-0.5 border border-[#1B3B2B]" />
            </div>
            <div>
              <span className="font-serif text-xl sm:text-2xl tracking-wide font-semibold text-[#1B3B2B] block leading-none">
                {siteConfig.brandName}
              </span>
              <span className="text-[10px] tracking-widest uppercase text-[#6B8E7B] font-medium block mt-1">
                Handmade & Gifts
              </span>
            </div>
          </button>

          {/* CENTER: Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-7 text-sm font-medium text-[#1F2421]">
            {[
              { id: "home", label: "Home" },
              { id: "shop", label: "Shop All" },
              { id: "hampers", label: "Gift Hampers" },
              { id: "custom-builder", label: "Make Your Hamper", isHighlight: true },
              { id: "story", label: "About Us" },
              { id: "contact", label: "Contact" },
            ].map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`relative py-1 transition-colors cursor-pointer ${
                  activeTab === link.id
                    ? "text-[#1B3B2B] font-semibold"
                    : "text-[#1F2421]/80 hover:text-[#1B3B2B]"
                }`}
              >
                {link.isHighlight && (
                  <span className="inline-flex items-center gap-1 text-[#C5A059] font-medium mr-1">
                    <Gift className="w-3.5 h-3.5" />
                  </span>
                )}
                {link.label}
                {activeTab === link.id && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#1B3B2B] rounded-full" />
                )}
              </button>
            ))}
          </nav>

          {/* RIGHT: Actions (Search, Wishlist, Cart, WhatsApp, Settings) */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            
            {/* Search Toggle */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-2 text-[#1F2421] hover:text-[#1B3B2B] hover:bg-[#F3EFEA] rounded-full transition-colors cursor-pointer"
              title="Search products"
              id="search-toggle-btn"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Wishlist */}
            <button
              onClick={() => handleNavClick("shop")}
              className="p-2 text-[#1F2421] hover:text-[#1B3B2B] hover:bg-[#F3EFEA] rounded-full transition-colors relative cursor-pointer hidden sm:flex"
              title="Wishlist"
              id="wishlist-toggle-btn"
            >
              <Heart className="w-5 h-5" />
              {totalWishlistCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-[#C5A059] text-[#FAF8F5] text-[10px] font-bold rounded-full flex items-center justify-center">
                  {totalWishlistCount}
                </span>
              )}
            </button>

            {/* Cart Icon Drawer Trigger */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="p-2 text-[#1F2421] hover:text-[#1B3B2B] hover:bg-[#F3EFEA] rounded-full transition-colors relative cursor-pointer"
              title="View Cart"
              id="cart-drawer-btn"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalCartCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-[#1B3B2B] text-[#FAF8F5] text-[10px] font-bold rounded-full flex items-center justify-center">
                  {totalCartCount}
                </span>
              )}
            </button>

            {/* WhatsApp Direct Quick CTA */}
            <button
              onClick={() => openWhatsAppOrder("general_contact")}
              className="hidden lg:inline-flex items-center gap-2 bg-[#1B3B2B] text-[#FAF8F5] text-xs font-semibold px-4 py-2.5 rounded-full hover:bg-[#12281D] transition-all shadow-sm cursor-pointer"
              id="header-whatsapp-cta"
            >
              <MessageCircle className="w-4 h-4 text-[#C5A059]" />
              <span>WhatsApp</span>
            </button>

            {/* Store Owner Quick Config Drawer Toggle */}
            <button
              onClick={() => setIsStoreOwnerModalOpen(true)}
              className="p-2 text-[#6B8E7B] hover:text-[#1B3B2B] rounded-full transition-colors cursor-pointer"
              title="Store Owner Settings"
              id="store-owner-config-btn"
            >
              <Settings className="w-4 h-4" />
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 md:hidden text-[#1F2421] hover:text-[#1B3B2B] rounded-lg transition-colors cursor-pointer"
              id="mobile-menu-toggle-btn"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-[#FAF8F5] flex flex-col justify-between p-6 animate-fadeIn md:hidden overflow-y-auto">
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-[#F3EFEA]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#1B3B2B] text-[#FAF8F5] flex items-center justify-center font-serif text-lg font-bold">
                  7R
                </div>
                <div>
                  <span className="font-serif text-xl font-semibold text-[#1B3B2B] block">
                    {siteConfig.brandName}
                  </span>
                  <span className="text-[10px] text-[#6B8E7B] tracking-wider uppercase block">
                    Handmade Skincare & Gifts
                  </span>
                </div>
              </div>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 text-[#1F2421] hover:bg-[#F3EFEA] rounded-full"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="py-8 space-y-4">
              {[
                { id: "home", label: "Home" },
                { id: "shop", label: "Shop All Skincare & Soaps" },
                { id: "hampers", label: "Gift Hampers & Boxes" },
                { id: "custom-builder", label: "Customize Gift Hamper", isHighlight: true },
                { id: "story", label: "Our Story" },
                { id: "contact", label: "Contact & WhatsApp Inquiry" },
                { id: "faq", label: "Frequently Asked Questions" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left py-3 px-4 rounded-xl flex items-center justify-between text-base font-medium transition-colors cursor-pointer ${
                    activeTab === item.id
                      ? "bg-[#1B3B2B] text-[#FAF8F5]"
                      : "text-[#1F2421] hover:bg-[#F3EFEA]"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {item.isHighlight && <Gift className="w-4 h-4 text-[#C5A059]" />}
                    {item.label}
                  </span>
                  <ChevronRight className="w-4 h-4 opacity-60" />
                </button>
              ))}
            </nav>
          </div>

          <div className="space-y-4 pt-6 border-t border-[#F3EFEA]">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                openWhatsAppOrder("general_contact");
              }}
              className="w-full bg-[#1B3B2B] text-[#FAF8F5] py-3.5 rounded-xl font-medium text-sm flex items-center justify-center gap-2 shadow-sm cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-[#C5A059]" />
              Order directly on WhatsApp
            </button>
            <p className="text-center text-xs text-[#6B8E7B]">
              Pan-India Shipping • Handmade with Love
            </p>
          </div>
        </div>
      )}
    </>
  );
};
