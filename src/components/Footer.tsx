import React from "react";
import { useStore } from "../context/StoreContext";
import { MessageCircle, Instagram, Leaf, Heart, ArrowUp } from "lucide-react";

export const Footer: React.FC = () => {
  const { siteConfig, setActiveTab, setSelectedCategory, openWhatsAppOrder } = useStore();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNav = (tab: string, catSlug?: string) => {
    setActiveTab(tab);
    if (catSlug !== undefined) {
      setSelectedCategory(catSlug);
    }
    scrollToTop();
  };

  return (
    <footer className="bg-[#12281D] text-[#FAF8F5] pt-16 pb-24 md:pb-16 border-t border-[#1B3B2B] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-[#2A533E]">
          
          {/* Col 1: Brand & Identity (4 cols) */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#FAF8F5] text-[#1B3B2B] flex items-center justify-center font-serif text-lg font-bold">
                7R
              </div>
              <div>
                <span className="font-serif text-2xl font-semibold tracking-wide text-white block">
                  {siteConfig.brandName}
                </span>
                <span className="text-[10px] tracking-widest uppercase text-[#C5A059] block">
                  {siteConfig.tagline}
                </span>
              </div>
            </div>

            <p className="text-xs text-[#FAF8F5]/75 leading-relaxed font-normal max-w-sm">
              Handmade with care, created to make everyday skincare and gifting more meaningful. 100% natural-inspired formulations dispatched across India.
            </p>

            <div className="pt-2 flex items-center space-x-3">
              <button
                onClick={() => openWhatsAppOrder("general_contact")}
                className="w-9 h-9 rounded-full bg-[#2A533E] hover:bg-[#C5A059] hover:text-[#1B3B2B] text-[#FAF8F5] flex items-center justify-center transition-colors cursor-pointer"
                title="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </button>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[#2A533E] hover:bg-[#C5A059] hover:text-[#1B3B2B] text-[#FAF8F5] flex items-center justify-center transition-colors cursor-pointer"
                title="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links - Shop (2 cols) */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="font-serif text-sm font-bold text-[#C5A059] uppercase tracking-wider">
              Shop Categories
            </h4>
            <ul className="space-y-2 text-xs font-normal text-[#FAF8F5]/80">
              <li>
                <button onClick={() => handleNav("shop", "soaps")} className="hover:text-[#C5A059] transition-colors cursor-pointer">
                  Handmade Soaps
                </button>
              </li>
              <li>
                <button onClick={() => handleNav("shop", "skincare")} className="hover:text-[#C5A059] transition-colors cursor-pointer">
                  Skincare & Oils
                </button>
              </li>
              <li>
                <button onClick={() => handleNav("shop", "tan-care")} className="hover:text-[#C5A059] transition-colors cursor-pointer">
                  Tan Care & Scrubs
                </button>
              </li>
              <li>
                <button onClick={() => handleNav("shop", "pigmentation-care")} className="hover:text-[#C5A059] transition-colors cursor-pointer">
                  Pigmentation Care
                </button>
              </li>
              <li>
                <button onClick={() => handleNav("hampers")} className="hover:text-[#C5A059] transition-colors cursor-pointer">
                  Gift Hampers
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Experience & Customization (3 cols) */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-serif text-sm font-bold text-[#C5A059] uppercase tracking-wider">
              Gifting & Support
            </h4>
            <ul className="space-y-2 text-xs font-normal text-[#FAF8F5]/80">
              <li>
                <button onClick={() => handleNav("custom-builder")} className="hover:text-[#C5A059] transition-colors cursor-pointer flex items-center gap-1">
                  <span>Custom Gift Builder</span>
                  <span className="bg-[#C5A059] text-[#1B3B2B] text-[9px] font-bold px-1.5 py-0.5 rounded">NEW</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleNav("story")} className="hover:text-[#C5A059] transition-colors cursor-pointer">
                  Our Story & Values
                </button>
              </li>
              <li>
                <button onClick={() => handleNav("contact")} className="hover:text-[#C5A059] transition-colors cursor-pointer">
                  Contact & WhatsApp Support
                </button>
              </li>
              <li>
                <button onClick={() => handleNav("faq")} className="hover:text-[#C5A059] transition-colors cursor-pointer">
                  Frequently Asked Questions
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Dispatch & Guarantees (3 cols) */}
          <div className="md:col-span-3 space-y-3 bg-[#1B3B2B] p-5 rounded-2xl border border-[#2A533E]">
            <div className="flex items-center gap-2 text-[#C5A059] font-semibold text-xs uppercase tracking-wider">
              <Leaf className="w-4 h-4" />
              <span>Pan-India Dispatch</span>
            </div>
            <p className="text-xs text-[#FAF8F5]/80 leading-relaxed">
              Every package is handmade fresh on order and delivered safely via insured express couriers across all Indian postal codes.
            </p>
            <p className="text-[11px] text-[#6B8E7B]">
              WhatsApp: {siteConfig.displayWhatsappNumber}
            </p>
          </div>

        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#6B8E7B] gap-4">
          <p>© 2026 {siteConfig.brandName}. All rights reserved. Handcrafted with care.</p>
          
          <div className="flex items-center space-x-4">
            <button onClick={() => handleNav("faq")} className="hover:text-[#C5A059] transition-colors">
              Privacy & Terms
            </button>
            <span>•</span>
            <button onClick={() => handleNav("faq")} className="hover:text-[#C5A059] transition-colors">
              Shipping & Returns
            </button>
            <span>•</span>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 text-[#C5A059] hover:underline cursor-pointer ml-2"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
